import React,{useCallback,useEffect,useMemo,useState} from "react";
import {supabase} from "./lib/supabase";
import {api} from "./lib/api";

const EMPTY={title:"",jobFamily:"technology",seniority:"entry",employmentType:"full_time",location:"",description:"",timeBudgetSeconds:2700};
const SENIORITY=[["intern","Intern"],["entry","Entry / Fresher"],["junior","Junior"],["mid","Mid-level"],["senior","Senior"],["lead","Lead"],["executive","Executive"]];

function AuthScreen(){
  const [mode,setMode]=useState("login"),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState(""),[message,setMessage]=useState("");
  async function submit(e){
    e.preventDefault();setBusy(true);setError("");setMessage("");
    try{
      if(!supabase)throw new Error("Copy .env.example to .env and configure Supabase first.");
      if(mode==="login"){
        const {error}=await supabase.auth.signInWithPassword({email,password});if(error)throw error;
      }else{
        const {data,error}=await supabase.auth.signUp({email,password,options:{emailRedirectTo:window.location.origin}});
        if(error)throw error;if(!data.session)setMessage("Account created. Verify your email, then return here to sign in.");
      }
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }
  return <main className="auth-page"><section className="auth-card">
    <div className="brand">CRACKNCODE <span>COMPANY PORTAL</span></div><p className="eyebrow">EMPLOYER WORKSPACE</p>
    <h1>Build your hiring pipeline.</h1><p className="muted">Create and publish role descriptions, review applicants and manage interview invitations in your company workspace.</p>
    <div className="tabs"><button className={mode==="login"?"active":""} onClick={()=>setMode("login")}>Sign in</button><button className={mode==="signup"?"active":""} onClick={()=>setMode("signup")}>Create account</button></div>
    <form className="stack" onSubmit={submit}>
      <label>Work email<input type="email" value={email} onChange={e=>setEmail(e.target.value)} autoComplete="email" required/></label>
      <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={8} autoComplete={mode==="login"?"current-password":"new-password"} required/></label>
      <button className="primary" disabled={busy}>{busy?"Please wait…":mode==="login"?"Sign in":"Create company account"}</button>
    </form>
    {error&&<div className="alert error">{error}</div>}{message&&<div className="alert success">{message}</div>}
    <p className="fine">This is a separate company application. Your signed-in account must be an owner or member of a company workspace to manage its jobs.</p>
  </section></main>;
}

export default function App(){
  const [session,setSession]=useState(null),[loading,setLoading]=useState(true);
  const [organizations,setOrganizations]=useState([]),[orgId,setOrgId]=useState(""),[companyName,setCompanyName]=useState("");
  const [jobs,setJobs]=useState([]),[applications,setApplications]=useState([]);
  const [tab,setTab]=useState("jobs"),[jobId,setJobId]=useState(""),[job,setJob]=useState(null);
  const [form,setForm]=useState(EMPTY),[blueprint,setBlueprint]=useState(null);
  const [search,setSearch]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[inviteLink,setInviteLink]=useState("");

  const org=useMemo(()=>organizations.find(x=>x.id===orgId)||null,[organizations,orgId]);

  useEffect(()=>{
    if(!supabase){setLoading(false);return;}
    supabase.auth.getSession().then(({data})=>setSession(data.session||null)).finally(()=>setLoading(false));
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>setSession(s));
    return ()=>subscription.unsubscribe();
  },[]);

  const loadOrganizations=useCallback(async()=>{
    const r=await api("/organizations");const list=r.organizations||[];
    setOrganizations(list);setOrgId(current=>list.some(x=>x.id===current)?current:(list[0]?.id||""));
  },[]);
  const loadJobs=useCallback(async(id)=>{
    if(!id){setJobs([]);return;}
    const r=await api("/organizations/"+id+"/jobs");setJobs(r.jobs||[]);
  },[]);
  const loadApplications=useCallback(async(id)=>{
    if(!id){setApplications([]);return;}
    const r=await api("/organizations/"+id+"/applications");setApplications(r.applications||[]);
  },[]);

  useEffect(()=>{if(session)loadOrganizations().catch(e=>setError(e.message));},[session,loadOrganizations]);
  useEffect(()=>{
    if(!orgId)return;
    loadJobs(orgId).catch(e=>setError(e.message));loadApplications(orgId).catch(e=>setError(e.message));
  },[orgId,loadJobs,loadApplications]);

  async function createOrganization(e){
    e.preventDefault();setBusy(true);setError("");
    try{await api("/organizations",{method:"POST",body:JSON.stringify({name:companyName})});setCompanyName("");await loadOrganizations();setNotice("Company workspace created.");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }

  function resetEditor(){setJobId("");setJob(null);setBlueprint(null);setForm(EMPTY);setInviteLink("");setError("");setNotice("");}

  async function openJob(id){
    setError("");setNotice("");setInviteLink("");setBlueprint(null);setJobId(id);
    try{
      const r=await api("/organizations/"+orgId+"/jobs/"+id);
      setJob(r.job);
      setBlueprint(r.blueprint?{...r.blueprint,competencies:r.competencies||[]}:null);
      setForm({
        title:r.job.title,jobFamily:r.job.job_family,seniority:r.job.seniority,
        employmentType:r.job.employment_type||"full_time",location:r.job.location||"",
        description:r.job.description,timeBudgetSeconds:r.blueprint?.time_budget_seconds||2700
      });
    }catch(e){setError(e.message);}
  }

  async function analyseRole(e){
    e.preventDefault();setBusy(true);setError("");setNotice("");
    try{
      if(!orgId)throw new Error("Create or select a company workspace first.");
      const r=await api("/organizations/"+orgId+"/blueprints/analyze",{
        method:"POST",body:JSON.stringify({title:form.title,description:form.description,jobFamily:form.jobFamily,seniority:form.seniority})
      });
      setBlueprint({...r.blueprint,timeBudgetSeconds:form.timeBudgetSeconds});
      setNotice("Competency blueprint prepared. Review it before saving.");
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }

  function updateCompetency(index,patch){
    setBlueprint(current=>({...current,competencies:current.competencies.map((x,i)=>i===index?{...x,...patch}:x)}));
  }

  async function saveJob(){
    setError("");setNotice("");
    if(!blueprint?.competencies?.length){setError("Analyse the role and keep at least one competency.");return;}
    setBusy(true);
    try{
      const payload={
        title:form.title,jobFamily:form.jobFamily,seniority:form.seniority,
        employmentType:form.employmentType,location:form.location,description:form.description,
        timeBudgetSeconds:Number(form.timeBudgetSeconds),competencies:blueprint.competencies
      };
      let result;
      if(jobId){
        result=await api("/organizations/"+orgId+"/jobs/"+jobId,{method:"PUT",body:JSON.stringify(payload)});
      }else{
        result=await api("/organizations/"+orgId+"/jobs",{method:"POST",body:JSON.stringify(payload)});
      }
      const id=result.result?.job_id||jobId;
      await loadJobs(orgId);setNotice(jobId?"A new job and assessment version has been saved. Approve it before publishing again.":"Job description saved as a draft.");
      if(id)await openJob(id);
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }

  async function approveBlueprint(){
    if(!blueprint?.id)return;setBusy(true);setError("");setNotice("");
    try{await api("/blueprints/"+blueprint.id+"/approve",{method:"POST",body:"{}"});await openJob(jobId);await loadJobs(orgId);setNotice("Assessment blueprint approved. Publish the job to make it visible to employees.");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }
  async function publishJob(){
    setBusy(true);setError("");setNotice("");
    try{await api("/organizations/"+orgId+"/jobs/"+jobId+"/publish",{method:"POST",body:"{}"});await loadJobs(orgId);await openJob(jobId);setNotice("Job published. Employees can now see the description and apply.");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }
  async function setJobStatus(status){
    setBusy(true);setError("");setNotice("");
    try{await api("/organizations/"+orgId+"/jobs/"+jobId+"/status",{method:"POST",body:JSON.stringify({status})});await loadJobs(orgId);await openJob(jobId);setNotice("Job status updated to "+status.replaceAll("_"," ")+".");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }
  async function updateApplication(id,status){
    setBusy(true);setError("");setNotice("");
    try{await api("/organizations/"+orgId+"/applications/"+id+"/status",{method:"POST",body:JSON.stringify({status})});await loadApplications(orgId);setNotice("Applicant status updated.");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }
  async function inviteApplicant(item){
    setBusy(true);setError("");setInviteLink("");
    try{const r=await api("/organizations/"+orgId+"/jobs/"+item.job_id+"/invitations",{method:"POST",body:JSON.stringify({email:item.candidate_email})});setInviteLink(r.inviteUrl);setNotice("Interview invitation link created for "+item.candidate_email+".");}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }
  async function signOut(){await supabase.auth.signOut();setOrganizations([]);setJobs([]);setApplications([]);}

  const filteredJobs=jobs.filter(x=>(x.title||"").toLowerCase().includes(search.toLowerCase()));
  const filteredApps=applications.filter(x=>[x.candidate_email,x.job?.title,x.status].join(" ").toLowerCase().includes(search.toLowerCase()));

  if(loading)return <main className="screen-center">Loading company portal…</main>;
  if(!supabase)return <main className="screen-center"><div className="panel"><h2>Supabase setup required</h2><p>Copy .env.example to .env and add your project URL and public key.</p></div></main>;
  if(!session)return <AuthScreen/>;

  return <div className="app-shell">
    <header className="topbar"><div className="brand">CRACKNCODE <span>COMPANY PORTAL</span></div><div className="top-actions"><span>{session.user.email}</span><button className="ghost" onClick={signOut}>Sign out</button></div></header>
    <main className="workspace">
      <section className="page-heading"><div><p className="eyebrow">EMPLOYER CONTROL CENTRE</p><h1>Company hiring desk</h1><p className="muted">Your company controls the job descriptions. Employees see only jobs you publish.</p></div><span className="live-tag"><i/> Separate company application</span></section>
      {error&&<div className="alert error">{error}</div>}{notice&&<div className="alert success">{notice}</div>}

      {!organizations.length?<section className="panel setup-panel">
        <p className="eyebrow">COMPANY SETUP</p><h2>Create your company workspace</h2><p className="muted">This is your private employer space. Other companies cannot view your requisitions or applicants.</p>
        <form className="inline-form" onSubmit={createOrganization}><label>Company name<input value={companyName} onChange={e=>setCompanyName(e.target.value)} required minLength={2} maxLength={120} placeholder="Example Technologies"/></label><button className="primary" disabled={busy}>{busy?"Creating…":"Create company workspace"}</button></form>
      </section>:<>
        <section className="org-bar"><div><small>ACTIVE COMPANY</small><strong>{org?.name}</strong><span>{org?.role?.replaceAll("_"," ")}</span></div><select value={orgId} onChange={e=>{setOrgId(e.target.value);resetEditor();}}>{organizations.map(x=><option key={x.id} value={x.id}>{x.name}</option>)}</select></section>
        <nav className="main-tabs"><button className={tab==="jobs"?"selected":""} onClick={()=>setTab("jobs")}>Job descriptions <b>{jobs.length}</b></button><button className={tab==="applications"?"selected":""} onClick={()=>setTab("applications")}>Applicants <b>{applications.length}</b></button></nav>

        {tab==="jobs"?<div className="portal-grid">
          <aside className="panel list-panel"><div className="panel-heading"><div><p className="eyebrow">YOUR REQUISITIONS</p><h2>Job descriptions</h2></div><button className="primary small" onClick={resetEditor}>+ New job</button></div>
            <input className="search" placeholder="Search your jobs…" value={search} onChange={e=>setSearch(e.target.value)}/>
            <div className="job-list">{filteredJobs.map(x=>{
              const version=(x.blueprints||[]).slice().sort((a,b)=>b.version-a.version)[0];
              return <button key={x.id} className={jobId===x.id?"job-list-item active":"job-list-item"} onClick={()=>openJob(x.id)}>
                <span className="status-line"><i className={x.status==="open"?"dot green":"dot"}/>{x.status.replaceAll("_"," ")} · {version?"Blueprint v"+version.version+" · "+version.status:"No blueprint"}</span>
                <strong>{x.title}</strong><small>{x.job_family} · {x.seniority}</small>
              </button>;
            })}{!filteredJobs.length&&<div className="empty">No job descriptions yet. Create your first role.</div>}</div>
          </aside>

          <section className="panel editor-panel">
            <div className="panel-heading"><div><p className="eyebrow">{jobId?"EDIT ROLE":"NEW REQUISITION"}</p><h2>{jobId?"Job description editor":"Create a role"}</h2></div>{job&&<span className="status-pill">{job.status}</span>}</div>
            <form onSubmit={analyseRole} className="form-grid">
              <label className="full">Job title<input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required minLength={2} maxLength={160} placeholder="Software Engineer / SAP FICO Analyst"/></label>
              <label>Job family<select value={form.jobFamily} onChange={e=>setForm({...form,jobFamily:e.target.value})}><option value="technology">Technology</option><option value="business">Business</option></select></label>
              <label>Seniority<select value={form.seniority} onChange={e=>setForm({...form,seniority:e.target.value})}>{SENIORITY.map(x=><option key={x[0]} value={x[0]}>{x[1]}</option>)}</select></label>
              <label>Employment type<select value={form.employmentType} onChange={e=>setForm({...form,employmentType:e.target.value})}><option value="full_time">Full time</option><option value="part_time">Part time</option><option value="contract">Contract</option><option value="internship">Internship</option><option value="temporary">Temporary</option></select></label>
              <label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Mumbai / Hybrid / Remote"/></label>
              <label className="full">Full job description<textarea rows={10} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} minLength={40} maxLength={30000} required placeholder="Company introduction, role responsibilities, required skills, qualifications, experience, working arrangements and success criteria…"/></label>
              <label>Interview time budget<select value={form.timeBudgetSeconds} onChange={e=>setForm({...form,timeBudgetSeconds:Number(e.target.value)})}><option value={1800}>30 minutes</option><option value={2700}>45 minutes</option><option value={3600}>60 minutes</option><option value={5400}>90 minutes</option></select></label>
              <div className="analysis-action"><button className="primary" disabled={busy}>{busy?"Analysing…":"Analyse description & build assessment"}</button></div>
            </form>

            {blueprint&&<section className="blueprint-box">
              <div className="blueprint-head"><div><p className="eyebrow">ASSESSMENT BLUEPRINT · {blueprint.version?"VERSION "+blueprint.version:"DRAFT PROPOSAL"}</p><h3>Role competencies</h3></div><span className="warning-pill">Human approval required</span></div>
              <p className="muted">Review the proposed skills before saving. Changes to an existing role create a new version; candidates already in progress keep their original version.</p>
              <div className="competencies">{blueprint.competencies.map((x,i)=><article className="competency" key={x.code}>
                <div className="competency-title"><strong>{x.name}</strong><button type="button" className="remove" onClick={()=>setBlueprint({...blueprint,competencies:blueprint.competencies.filter((_,n)=>n!==i)})}>Remove</button></div>
                <div className="form-grid">
                  <label>Importance<select value={x.importance} onChange={e=>updateCompetency(i,{importance:e.target.value})}>{["critical","high","medium","low"].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
                  <label>Minimum level<select value={x.minimumLevel} onChange={e=>updateCompetency(i,{minimumLevel:Number(e.target.value)})}>{[1,2,3,4].map(v=><option key={v} value={v}>{v} / 4</option>)}</select></label>
                </div><small>{(x.evidenceCriteria||[]).join(" · ")}</small>
              </article>)}</div>
              <div className="blueprint-footer"><span>{blueprint.competencies.length} competencies · versioned assessment</span><button className="primary" onClick={saveJob} disabled={busy||!blueprint.competencies.length}>{busy?"Saving…":jobId?"Save new job version":"Save job as draft"}</button></div>
            </section>}

            {job&&<section className="publish-box">
              <div><p className="eyebrow">PUBLISHING</p><strong>{job.status==="open"?"This job is visible in the employee portal.":"Employees cannot see this job until you publish it."}</strong><small>Latest blueprint: {blueprint?.status||"Not available"} {blueprint?.version?"· v"+blueprint.version:""}</small></div>
              <div className="publish-actions">
                {blueprint?.status==="draft"&&<button className="secondary" onClick={approveBlueprint} disabled={busy||!["owner","admin","hiring_manager"].includes(org?.role)}>Approve blueprint</button>}
                {blueprint?.status==="approved"&&job.status!=="open"&&<button className="primary" onClick={publishJob} disabled={busy}>Publish to employee portal</button>}
                {job.status==="open"&&<button className="secondary" onClick={()=>setJobStatus("on_hold")} disabled={busy}>Pause listing</button>}
                {["on_hold","draft"].includes(job.status)&&blueprint?.status==="approved"&&<button className="primary" onClick={publishJob} disabled={busy}>Publish / republish</button>}
                {["open","on_hold"].includes(job.status)&&<button className="danger" onClick={()=>setJobStatus("closed")} disabled={busy}>Close job</button>}
              </div>
            </section>}
          </section>
        </div>:<section className="panel applicants-panel">
          <div className="panel-heading"><div><p className="eyebrow">CANDIDATE PIPELINE</p><h2>Applicants</h2></div><span className="status-pill">{applications.length} applications</span></div>
          <input className="search" placeholder="Search candidate, job or status…" value={search} onChange={e=>setSearch(e.target.value)}/>
          {inviteLink&&<div className="invite-output"><strong>Interview invitation link</strong><input readOnly value={inviteLink}/><button className="secondary" onClick={()=>navigator.clipboard.writeText(inviteLink)}>Copy link</button></div>}
          <div className="application-list">{filteredApps.map(x=><article className="application-card" key={x.id}>
            <div className="application-main"><strong>{x.candidate_email}</strong><span>{x.job?.title||"Job role"} · Applied {new Date(x.created_at).toLocaleDateString()}</span><p>{x.cover_note||"No cover note supplied."}</p>{x.company_note&&<small>Company note: {x.company_note}</small>}</div>
            <div className="application-actions"><span className={"application-status status-"+x.status}>{x.status.replaceAll("_"," ")}</span>
              <select value={x.status} disabled={busy||["withdrawn","rejected"].includes(x.status)} onChange={e=>updateApplication(x.id,e.target.value)}>{["submitted","under_review","shortlisted","invited","rejected"].map(v=><option key={v} value={v}>{v.replaceAll("_"," ")}</option>)}</select>
              {["shortlisted","invited"].includes(x.status)&&<button className="secondary small" onClick={()=>inviteApplicant(x)} disabled={busy}>Create interview invite</button>}
            </div>
          </article>)}{!filteredApps.length&&<div className="empty">No applications yet. New employee applications will appear here.</div>}</div>
        </section>}
      </>}
    </main>
    <footer className="site-footer">CrackNCode Intelligence · Company Portal · Your team remains responsible for hiring decisions.</footer>
  </div>;
}
