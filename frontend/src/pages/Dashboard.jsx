import React, { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "../supabase";
import { useTheme } from "../context/ThemeContext";
import "../styles/Dashboard.css";

const DAY = 86400000;
const clamp = (n) => Math.max(0, Math.min(100, Math.round(Number(n) || 0)));
const dateKey = (date) => {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
};
const startOfWeek = (date = new Date()) => {
  const d = new Date(date); d.setHours(0,0,0,0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d;
};
const average = (values) => values.length ? values.reduce((a,b)=>a+b,0)/values.length : null;

export default function Dashboard() {
  const { themeName } = useTheme();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [activity, setActivity] = useState([]);
  const [goals, setGoals] = useState([]);
  const [goalDraft, setGoalDraft] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async (userId) => {
    const [activityResult, goalsResult] = await Promise.all([
      supabase.from("dashboard_activity").select("*").eq("user_id", userId).order("created_at", { ascending: false }).limit(2000),
      supabase.from("dashboard_weekly_goals").select("*").eq("user_id", userId).order("created_at", { ascending: true }),
    ]);
    if (activityResult.error) throw activityResult.error;
    if (goalsResult.error) throw goalsResult.error;
    setActivity(activityResult.data || []);
    setGoals(goalsResult.data || []);
  }, []);

  useEffect(() => {
    let alive = true;
    let channel;
    (async () => {
      try {
        const { data, error: authError } = await supabase.auth.getUser();
        if (authError) throw authError;
        if (!data.user) throw new Error("Please sign in to view your dashboard.");
        if (!alive) return;
        setUser(data.user);
        setProfile(data.user.user_metadata || {});
        await loadDashboard(data.user.id);
        channel = supabase.channel(`dashboard-${data.user.id}`)
          .on("postgres_changes", { event: "*", schema: "public", table: "dashboard_activity", filter: `user_id=eq.${data.user.id}` }, () => loadDashboard(data.user.id))
          .on("postgres_changes", { event: "*", schema: "public", table: "dashboard_weekly_goals", filter: `user_id=eq.${data.user.id}` }, () => loadDashboard(data.user.id))
          .subscribe();
      } catch (e) { if (alive) setError(e.message || "Could not load dashboard."); }
      finally { if (alive) setLoading(false); }
    })();
    return () => { alive = false; if (channel) supabase.removeChannel(channel); };
  }, [loadDashboard]);

  const now = new Date();
  const weekStart = startOfWeek(now);
  const weekKey = dateKey(weekStart);
  const completed = activity.filter(a => a.activity_type === "problem_solved" || a.activity_type === "interview_completed");
  const solvedByDifficulty = useMemo(() => {
    const unique = new Map();
    completed.filter(a => a.activity_type === "problem_solved").forEach(a => unique.set(`${a.problem_id}`, a));
    return ["Easy", "Medium", "Hard"].reduce((o,d) => { o[d] = [...unique.values()].filter(a => (a.difficulty || "").toLowerCase() === d.toLowerCase()).length; return o; }, {});
  }, [completed]);
  const uniqueSolved = solvedByDifficulty.Easy + solvedByDifficulty.Medium + solvedByDifficulty.Hard;
  const activityByDay = useMemo(() => {
    const map = new Map();
    activity.forEach(a => { const k = dateKey(a.created_at); const item = map.get(k) || { attempts: 0, solved: 0, interviews: 0 }; if (a.activity_type === "problem_opened") item.attempts++; if (a.activity_type === "problem_solved") item.solved++; if (a.activity_type === "interview_completed") item.interviews++; map.set(k,item); });
    return map;
  }, [activity]);
  const streak = useMemo(() => {
    const active = new Set(activity.filter(a => ["problem_opened","problem_run","problem_solved","interview_completed"].includes(a.activity_type)).map(a => dateKey(a.created_at)));
    let cursor = new Date(); cursor.setHours(0,0,0,0);
    if (!active.has(dateKey(cursor))) cursor.setTime(cursor.getTime()-DAY);
    let count = 0; while (active.has(dateKey(cursor))) { count++; cursor.setTime(cursor.getTime()-DAY); }
    return count;
  }, [activity]);
  const weekActivity = useMemo(() => Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(d.getDate()+i);return {date:d,key:dateKey(d),...(activityByDay.get(dateKey(d))||{attempts:0,solved:0,interviews:0})};}), [weekStart,activityByDay]);
  const weekEvents = activity.filter(a => new Date(a.created_at) >= weekStart);
  const weekSolved = weekEvents.filter(a => a.activity_type === "problem_solved").length;
  const weekInterviews = weekEvents.filter(a => a.activity_type === "interview_completed").length;
  const practiceDays = new Set(weekEvents.filter(a => ["problem_opened","problem_run","problem_solved"].includes(a.activity_type)).map(a=>dateKey(a.created_at))).size;
  const weekGoals = goals.filter(g => g.week_start === weekKey);
  const goalsDone = weekGoals.filter(g=>g.completed).length;
  const goalPercent = weekGoals.length ? Math.round(goalsDone/weekGoals.length*100) : 0;
  const scores = useMemo(() => {
    const valid = activity.filter(a=>a.activity_type === "problem_solved" && a.score != null);
    return ["Easy","Medium","Hard"].map(d=>({difficulty:d,score:average(valid.filter(a=>(a.difficulty||"").toLowerCase()===d.toLowerCase()).map(a=>Number(a.score)))}));
  },[activity]);
  const interviewEvents = activity.filter(a=>a.activity_type === "interview_completed");
  const communication = average(interviewEvents.map(a=>a.communication_score).filter(v=>v!=null));
  const confidence = average(interviewEvents.map(a=>a.confidence_score).filter(v=>v!=null));
  const clarity = average(interviewEvents.map(a=>a.speech_clarity_score).filter(v=>v!=null));
  const solveEvents = activity.filter(a=>a.activity_type === "problem_solved");
  const solutionViewedProblems = new Set(activity.filter(a=>a.activity_type === "solution_viewed").map(a=>String(a.problem_id)));
  const problemSolving = average(solveEvents.map(a=>{const speed= a.elapsed_seconds == null ? 50 : Math.max(0,100-(Number(a.elapsed_seconds)/600)*100); return solutionViewedProblems.has(String(a.problem_id)) ? speed*0.7 : speed;}));
  const runEvents = activity.filter(a=>a.activity_type === "problem_run");
  const codingAccuracy = runEvents.length ? (runEvents.filter(a=>a.successful_run || a.accepted).length/runEvents.length)*100 : null;
  const skillRows = [
    ["Problem Solving",problemSolving], ["Coding Accuracy",codingAccuracy], ["Communication",communication], ["Confidence",confidence]
  ];
  const recentInterviews = interviewEvents.slice(0,4);

  const addGoal = async (e) => {
    e.preventDefault(); if (!goalDraft.trim() || !user) return;
    const { error: insertError } = await supabase.from("dashboard_weekly_goals").insert({ user_id:user.id, week_start:weekKey, title:goalDraft.trim(), completed:false });
    if (insertError) setError(insertError.message); else setGoalDraft("");
  };
  const toggleGoal = async (goal) => {
    const { error: updateError } = await supabase.from("dashboard_weekly_goals").update({completed:!goal.completed,updated_at:new Date().toISOString()}).eq("id",goal.id).eq("user_id",user.id);
    if(updateError) setError(updateError.message);
  };
  const deleteGoal = async (id) => { const {error:e}=await supabase.from("dashboard_weekly_goals").delete().eq("id",id).eq("user_id",user.id); if(e)setError(e.message); };
  const displayName = profile?.full_name || profile?.name || user?.email?.split("@")[0] || "Your Profile";
  const initials = displayName.split(/\s+/).slice(0,2).map(s=>s[0]).join("").toUpperCase();

  if (loading) return <div className="dashboard-page"><p>Loading your personal dashboard…</p></div>;
  if (error && !user) return <div className="dashboard-page"><p className="dash-error">{error}</p></div>;

  return <div className="dashboard-page" data-theme={themeName === "light" ? "light" : "dark"}>
    <div className="dashboard-heading"><div><h1>Dashboard</h1><p>Your interview preparation and progress</p></div><span className="dash-live"><i/> Live updates</span></div>
    {error && <p className="dash-error">{error}</p>}
    <section className="dashboard-top-grid">
      <div className="dash-card profile-card"><div className="profile-top"><div className="profile-avatar dash-initials">{initials}</div><div className="profile-details"><strong>{displayName}</strong><span>{user?.email}</span><small>{profile?.course || profile?.role || "Interview preparation"}</small></div></div><div className="profile-skills"><span>Skills</span><div className="profile-skill-tags">{(Array.isArray(profile?.skills)?profile.skills:["Problem Solving","Coding","Communication"]).slice(0,4).map(s=><span key={s}>{s}</span>)}</div></div></div>
      <div className="dash-card solved-card"><div className="solved-ring"><div className="ring-total">{uniqueSolved}</div></div><div className="difficulty-stats"><p className="easy"><i/> Easy <b>{solvedByDifficulty.Easy}</b></p><p className="medium"><i/> Medium <b>{solvedByDifficulty.Medium}</b></p><p className="hard"><i/> Hard <b>{solvedByDifficulty.Hard}</b></p><div className="solved-label">Unique problems solved</div></div></div>
      <div className="dash-card streak-card"><span className="card-eyebrow">Daily Streak</span><h2 className="streak-number">{streak} <small>days</small></h2><p>{streak ? "Keep it going!" : "Complete an activity today to start."}</p></div>
    </section>
    <section className="dashboard-middle-grid">
      <div className="dash-card activity-card"><div className="card-heading"><h3><span className="heading-icon">▥</span> Your Practice Activity</h3><span className="chart-legend">Attempts · Solved</span></div><div className="activity-bars">{weekActivity.map(d=><div className="activity-day" key={d.key}><div className="bar-pair"><span className="attempt-bar" style={{height:`${Math.max(3,Math.min(100,d.attempts*12))}%`}} title={`${d.attempts} activities`}/><span className="solved-bar" style={{height:`${Math.max(3,Math.min(100,d.solved*12))}%`}} title={`${d.solved} solved`}/></div><small>{d.date.toLocaleDateString(undefined,{weekday:"short"})}</small><b>{d.attempts}</b></div>)}</div></div>
      <div className="dash-card performance-card"><div className="card-heading"><h3><span className="heading-icon">⌁</span> Performance Overview</h3></div><p className="performance-subtitle">Average score by difficulty</p><div className="difficulty-score-list">{scores.map(s=><div className="difficulty-score" key={s.difficulty}><span>{s.difficulty}</span><div className="skill-progress-track"><div className={`skill-progress-fill ${s.difficulty.toLowerCase()}-fill`} style={{width:`${s.score ?? 0}%`}}/></div><b>{s.score==null?"—":`${Math.round(s.score)}%`}</b></div>)}</div></div>
    </section>
    <section className="dashboard-middle-grid lower-grid">
      <div className="dash-card skill-card"><div className="card-heading"><h3><span className="heading-icon">◎</span> Skill Progress</h3></div><div className="skill-list">{skillRows.map(([name,value])=><div className="skill-row" key={name}><span className="skill-name">{name}</span><div className="skill-progress-track"><div className="skill-progress-fill" style={{width:`${clamp(value)}%`}}/></div><span className="skill-value">{value==null?"—":`${clamp(value)}%`}</span></div>)}</div><p className="skill-footnote">Communication and confidence use completed AI interview reviews. Problem solving uses solve time and solution views; coding accuracy uses successful runs.</p></div>
      <div className="dash-card recent-card"><div className="card-heading"><h3><span className="heading-icon">◷</span> Recent Interview Sessions</h3></div><div className="recent-list">{recentInterviews.length?recentInterviews.map(a=><div className="recent-session" key={a.id}><div><strong>{a.interview_type === "resume"?"Resume-based interview":"Practice interview"}</strong><span>{new Date(a.created_at).toLocaleString()}</span></div><b>{a.score==null?"Score pending":`${Math.round(a.score)}/100`}</b></div>):<p className="empty-message">Your completed interviews will appear here.</p>}</div></div>
    </section>
    <section className="dash-card weekly-card"><div className="card-heading"><h3><span className="heading-icon">◎</span> Weekly Goals</h3><span className="week-pill">THIS WEEK</span></div><div className="weekly-stats"><div><strong>{weekSolved}</strong><span>Problems Solved</span></div><div><strong>{weekInterviews}</strong><span>Mock Interviews</span></div><div><strong>{practiceDays}/7</strong><span>Practice Days</span></div></div><form className="goal-entry" onSubmit={addGoal}><input value={goalDraft} onChange={e=>setGoalDraft(e.target.value)} placeholder="Write a goal for this week…" maxLength={160}/><button type="submit" disabled={!goalDraft.trim()}>Add goal</button></form><div className="goal-list">{weekGoals.map(g=><div className="goal-item" key={g.id}><label><input type="checkbox" checked={g.completed} onChange={()=>toggleGoal(g)}/><span className={g.completed?"goal-done":""}>{g.title}</span></label><button type="button" onClick={()=>deleteGoal(g.id)} aria-label="Delete goal">×</button></div>)}{!weekGoals.length&&<p className="empty-message">Add goals above. Your checklist is saved to your account.</p>}</div><div className="weekly-progress-heading"><span>Weekly Completion</span><b>{goalPercent}%</b></div><div className="weekly-progress-track"><div className="weekly-progress-fill" style={{width:`${goalPercent}%`}}/></div></section>
  </div>;
}
