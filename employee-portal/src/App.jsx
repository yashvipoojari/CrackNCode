import React,{useCallback,useEffect,useMemo,useState} from "react";
import {BrowserRouter,Routes,Route,useNavigate,useLocation} from "react-router-dom";
import {supabase} from "./lib/supabase";
import {api} from "./lib/api";
import CandidateInvitation from "./candidate/CandidateInvitation.jsx";
import CandidateInterview from "./candidate/CandidateInterview.jsx";

function AuthScreen(){
  const navigate=useNavigate(),location=useLocation();
  const [mode,setMode]=useState("login"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const redirect=new URLSearchParams(location.search).get("redirect");
  function safeRedirect(){return redirect&&redirect.startsWith("/")&&!redirect.startsWith("//")?redirect:"/";}
  async function submit(e){
    e.preventDefault();setBusy(true);setError("");setNotice("");
    try{
      if(!supabase)throw new Error("Copy .env.example to .env and configure Supabase first.");
      if(mode==="login"){
        const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;
        navigate(safeRedirect());
      }else{
        const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}});
        if(error)throw error;
        if(data.session)navigate(safeRedirect());else setNotice("Account created. Verify your email, then sign in.");
      }
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }
  return <main className="auth-page"><section className="auth-card">
    <div className="brand">CRACKNCODE <span>EMPLOYEE PORTAL</span></div><p className="eyebrow">CANDIDATE WORKSPACE</p>
    <h1>Find a role that fits your skills.</h1><p className="muted">Browse published jobs, read the complete role description and track your applications.</p>
    <div className="tabs"><button className={mode==="login"?"active":""} onClick={()=>setMode("login")}>Sign in</button><button className={mode==="signup"?"active":""} onClick={()=>setMode("signup")}>Create account</button></div>
    <form className="stack" onSubmit={submit}>
      <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required/></label>
      <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={8} autoComplete={mode==="login"?"current-password":"new-password"} required/></label>
      <button className="primary" disabled={busy}>{busy?"Please wait…":mode==="login"?"Sign in":"Create employee account"}</button>
    </form>
    {error&&<div className="alert error">{error}</div>}{notice&&<div className="alert success">{notice}</div>}
    <p className="fine">This employee account is separate from the company portal. Your applications and interview information are visible only to the relevant hiring organisation.</p>
  </section></main>;
}

function EmployeeHome({session,onSignOut}){
  const [tab,setTab]=useState("jobs"),[jobs,setJobs]=useState([]),[applications,setApplications]=useState([]),[selected,setSelected]=useState(null);
  const [coverNote,setCoverNote]=useState(""),[search,setSearch]=useState(""),[family,setFamily]=useState("all");
  const [busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
  const loadJobs=useCallback(async()=>{
    const q=new URLSearchParams();if(search.trim())q.set("q",search.trim());if(family!=="all")q.set("family",family);
    const r=await api("/employee/jobs"+(q.toString()?"?"+q.toString():""));setJobs(r.jobs||[]);
  },[search,family]);
  const loadApplications=useCallback(async()=>{
    const r=await api("/employee/applications");setApplications(r.applications||[]);
  },[]);
  useEffect(()=>{loadJobs().catch(e=>setError(e.message));},[loadJobs]);
  useEffect(()=>{loadApplications().catch(e=>setError(e.message));},[loadApplications]);

  async function openJob(id){
    setError("");setNotice("");setBusy(true);
    try{const r=await api("/employee/jobs/"+id);setSelected(r);setCoverNote("");}
    catch(e){setError(e.message);setSelected(null);}finally{setBusy(false);}
  }
  async function apply(){
    if(!selected?.job?.id)return;
    setBusy(true);setError("");setNotice("");
    try{
      await api("/employee/jobs/"+selected.job.id+"/apply",{method:"POST",body:JSON.stringify({coverNote})});
      await Promise.all([loadApplications(),openJob(selected.job.id)]);
      setNotice("Your application has been submitted.");
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }
  async function withdraw(id){
    setBusy(true);setError("");setNotice("");
    try{await api("/employee/applications/"+id+"/withdraw",{method:"POST",body:"{}"});await loadApplications();setNotice("Your application was withdrawn.");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }

  return <div className="app-shell">
    <header className="topbar"><div className="brand">CRACKNCODE <span>EMPLOYEE PORTAL</span></div><div className="top-actions"><span>{session.user.email}</span><button className="ghost" onClick={onSignOut}>Sign out</button></div></header>
    <main className="workspace">
      <section className="page-heading"><div><p className="eyebrow">CANDIDATE WORKSPACE</p><h1>Explore opportunities.</h1><p className="muted">Read the job description first. Apply when you understand the role and its requirements.</p></div><span className="live-tag"><i/> Separate employee application</span></section>
      {error&&<div className="alert error">{error}</div>}{notice&&<div className="alert success">{notice}</div>}
      <nav className="main-tabs"><button className={tab==="jobs"?"selected":""} onClick={()=>setTab("jobs")}>Find jobs <b>{jobs.length}</b></button><button className={tab==="applications"?"selected":""} onClick={()=>setTab("applications")}>My applications <b>{applications.length}</b></button></nav>
      {tab==="jobs"?<>
        <section className="search-bar">
          <input placeholder="Search job title, skills, location or description…" value={search} onChange={e=>setSearch(e.target.value)}/>
          <select value={family} onChange={e=>setFamily(e.target.value)}><option value="all">All job categories</option><option value="technology">Technology</option><option value="business">Business</option></select>
          <button className="secondary" onClick={()=>loadJobs().catch(e=>setError(e.message))}>Search</button>
        </section>
        <div className="jobs-layout">
          <section className="job-results">
            <div className="section-head"><div><p className="eyebrow">PUBLISHED BY COMPANIES</p><h2>Available roles</h2></div><small>{jobs.length} open roles</small></div>
            {jobs.map(item=><button key={item.id} className={selected?.job?.id===item.id?"job-card selected":"job-card"} onClick={()=>openJob(item.id)}>
              <div className="job-card-top"><span className="family-tag">{item.job_family}</span><span>{item.location||"Location not specified"}</span></div>
              <h3>{item.title}</h3><p>{item.description.slice(0,180)}{item.description.length>180?"…":""}</p>
              <div className="job-card-bottom"><span>{item.seniority?.replaceAll("_"," ")} · {item.employment_type?.replaceAll("_"," ")}</span><strong>View full description →</strong></div>
            </button>)}
            {!jobs.length&&<div className="empty">No published jobs match your search. Try another keyword or category.</div>}
          </section>
          <section className="job-detail-panel">
            {!selected?<div className="detail-empty"><span>←</span><h2>Select a role</h2><p>Choose a published job to read its complete description, responsibilities and requirements.</p></div>:<>
              <div className="detail-top"><span className="family-tag">{selected.job.job_family}</span><span className="open-tag">OPEN FOR APPLICATIONS</span></div>
              <h2>{selected.job.title}</h2>
              <div className="job-meta"><span>{selected.job.location||"Location not specified"}</span><span>{selected.job.employment_type?.replaceAll("_"," ")}</span><span>{selected.job.seniority}</span></div>
              <div className="detail-divider"/>
              <h3>Full job description</h3>
              <div className="full-description">{selected.job.description}</div>
              <div className="detail-divider"/>
              <h3>Assessment information</h3>
              <p className="muted">The company has configured a job-specific assessment blueprint. If shortlisted or invited, you will receive a separate interview invitation with the assessment instructions.</p>
              {selected.application?<div className="already-applied"><strong>You have already applied</strong><span>Status: {selected.application.status.replaceAll("_"," ")}</span></div>:<>
                <label className="cover-label">Optional note to the hiring team<textarea rows={4} maxLength={3000} value={coverNote} onChange={e=>setCoverNote(e.target.value)} placeholder="Briefly explain your interest or relevant experience…"/></label>
                <button className="primary apply-button" disabled={busy} onClick={apply}>{busy?"Submitting…":"Apply for this role"}</button>
              </>}
              <small className="fine">Your application is shared with this job's hiring organisation only. Browsing a job does not start an interview or share your private practice history.</small>
            </>}
          </section>
        </div>
      </>:<section className="panel applications-panel">
        <div className="section-head"><div><p className="eyebrow">YOUR JOB ACTIVITY</p><h2>My applications</h2></div><small>{applications.length} applications</small></div>
        {applications.map(item=><article className="my-application" key={item.id}>
          <div className="application-info"><strong>{item.job?.title||"Job application"}</strong><span>{item.job?.location||"Location not specified"} · Applied {new Date(item.created_at).toLocaleDateString()}</span>{item.company_note&&<p>Company update: {item.company_note}</p>}</div>
          <div className="application-right"><span className={"application-status status-"+item.status}>{item.status.replaceAll("_"," ")}</span>
            {["submitted","under_review"].includes(item.status)&&<button className="danger small" disabled={busy} onClick={()=>withdraw(item.id)}>Withdraw application</button>}
          </div>
        </article>)}
        {!applications.length&&<div className="empty">You have not applied for a role yet. Open “Find jobs” to explore available opportunities.</div>}
      </section>}
    </main>
    <footer className="site-footer">CrackNCode Intelligence · Employee Portal · Your private practice data is not shared with employers.</footer>
  </div>;
}

function AppRouter(){
  const [session,setSession]=useState(null),[loading,setLoading]=useState(true);
  const navigate=useNavigate(),location=useLocation();
  useEffect(()=>{
    if(!supabase){setLoading(false);return;}
    supabase.auth.getSession().then(({data})=>setSession(data.session||null)).finally(()=>setLoading(false));
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,next)=>setSession(next));
    return ()=>subscription.unsubscribe();
  },[]);
  useEffect(()=>{
    if(session&&location.pathname==="/" ){
      const redirect=new URLSearchParams(location.search).get("redirect");
      if(redirect&&redirect.startsWith("/")&&!redirect.startsWith("//"))navigate(redirect,{replace:true});
    }
  },[session,location.pathname,location.search,navigate]);

  async function signOut(){await supabase.auth.signOut();}
  if(loading)return <main className="screen-center">Loading employee portal…</main>;
  if(!supabase)return <main className="screen-center"><div className="panel"><h2>Supabase setup required</h2><p>Copy .env.example to .env and set your project URL and public key.</p></div></main>;
  return <Routes>
    <Route path="/" element={session?<EmployeeHome session={session} onSignOut={signOut}/>:<AuthScreen/>}/>
    <Route path="/candidate/invite/:token" element={<CandidateInvitation/>}/>
    <Route path="/candidate/interview/:sessionId" element={<CandidateInterview/>}/>
    <Route path="*" element={<EmployeeHome session={session} onSignOut={signOut}/>}/>
  </Routes>;
}

export default function App(){return <BrowserRouter><AppRouter/></BrowserRouter>;}
