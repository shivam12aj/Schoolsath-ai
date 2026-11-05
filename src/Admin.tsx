import { useEffect,useState } from "react";
import { supabase } from "./lib/supabase";
import { BrainCircuit,ShieldCheck,Users,Building2,FileText,Inbox,RefreshCw,LogOut,LockKeyhole } from "lucide-react";
type Profile={id:string;email:string|null;display_name:string|null;created_at:string};
type WorkspaceRow={id:string;name:string;owner_id:string;created_at:string};
type Enquiry={id:string;name:string;email:string;company:string|null;service:string;status:string;created_at:string;message:string};
type Trial={workspace_id:string;started_by:string;starts_at:string;ends_at:string;status:string};
export default function Admin(){
 const [checking,setChecking]=useState(true),[allowed,setAllowed]=useState(false),[error,setError]=useState(""),[tab,setTab]=useState("overview");
 const [profiles,setProfiles]=useState<Profile[]>([]),[spaces,setSpaces]=useState<WorkspaceRow[]>([]),[enquiries,setEnquiries]=useState<Enquiry[]>([]),[trials,setTrials]=useState<Trial[]>([]);
 async function load(){
  setChecking(true);setError("");
  const {data:{user},error:authError}=await supabase.auth.getUser();
  if(authError||!user){window.location.assign("/login");return;}
  const {data:grant,error:grantError}=await supabase.from("platform_admins").select("user_id").eq("user_id",user.id).maybeSingle();
  if(grantError){setError(grantError.message);setChecking(false);return;}
  if(!grant){setAllowed(false);setChecking(false);return;}
  setAllowed(true);
  const [p,w,e,t]=await Promise.all([
   supabase.from("profiles").select("id,email,display_name,created_at").order("created_at",{ascending:false}),
   supabase.from("workspaces").select("id,name,owner_id,created_at").order("created_at",{ascending:false}),
   supabase.from("service_enquiries").select("id,name,email,company,service,status,created_at,message").order("created_at",{ascending:false}),
   supabase.from("workspace_trials").select("workspace_id,started_by,starts_at,ends_at,status").order("starts_at",{ascending:false})
  ]);
  if(p.error||w.error||e.error||t.error)setError([p.error?.message,w.error?.message,e.error?.message,t.error?.message].filter(Boolean).join(" · "));
  setProfiles((p.data??[]) as Profile[]);setSpaces((w.data??[]) as WorkspaceRow[]);setEnquiries((e.data??[]) as Enquiry[]);setTrials((t.data??[]) as Trial[]);setChecking(false);
 }
 useEffect(()=>{void load();},[]);
 async function changeStatus(id:string,status:string){const {error:e}=await supabase.from("service_enquiries").update({status}).eq("id",id);if(e)setError(e.message);else await load();}
 async function signOut(){await supabase.auth.signOut();window.location.assign("/login");}
 if(checking)return <main className="admin-shell"><section className="admin-panel">Checking administrator access…</section></main>;
 if(!allowed)return <main className="admin-shell"><header className="admin-nav"><a href="/" className="brand"><span className="brand-mark"><BrainCircuit/></span><span>SVCORE AI<small>Admin centre</small></span></a><a href="/workspace">My workspace</a></header><div className="admin-wrap"><div className="admin-panel"><LockKeyhole/><h1>Admin access restricted</h1><p>This account has not been granted platform administrator access. Sign in with the authorised owner account or contact the platform administrator.</p>{error&&<p className="auth-error">{error}</p>}</div></div></main>;
 return <main className="admin-shell"><header className="admin-nav"><a href="/" className="brand"><span className="brand-mark"><BrainCircuit/></span><span>SVCORE AI<small>Admin console</small></span></a><div className="admin-actions"><a href="/workspace">User workspace</a><button onClick={load}><RefreshCw size={15}/> Refresh</button><button onClick={signOut}><LogOut size={15}/> Sign out</button></div></header><div className="admin-wrap"><span className="eyebrow">PLATFORM OPERATIONS</span><h1>Admin dashboard</h1><p className="admin-lead">Manage platform accounts, workspaces, service requests and trial records. Access is restricted to explicitly authorised administrators.</p>{error&&<div className="workspace-alert">{error}</div>}<div className="admin-tabs">{["overview","users","workspaces","enquiries","trials"].map(x=><button className={tab===x?"active":""} onClick={()=>setTab(x)}>{x[0].toUpperCase()+x.slice(1)}</button>)}</div>
 {tab==="overview"&&<div className="admin-metrics"><article><Users/><span>Accounts</span><strong>{profiles.length}</strong></article><article><Building2/><span>Workspaces</span><strong>{spaces.length}</strong></article><article><Inbox/><span>Enquiries</span><strong>{enquiries.length}</strong></article><article><FileText/><span>Trials</span><strong>{trials.length}</strong></article></div>}
 {tab==="users"&&<section className="admin-panel"><h2>Registered users</h2>{profiles.map(p=><article className="admin-row" key={p.id}><div><strong>{p.display_name||"User"}</strong><small>{p.email||p.id}</small></div><span>{new Date(p.created_at).toLocaleDateString()}</span></article>)}{!profiles.length&&<p>No profile records yet.</p>}</section>}
 {tab==="workspaces"&&<section className="admin-panel"><h2>Workspaces</h2>{spaces.map(w=><article className="admin-row" key={w.id}><div><strong>{w.name}</strong><small>Owner ID: {w.owner_id}</small></div><span>{new Date(w.created_at).toLocaleDateString()}</span></article>)}{!spaces.length&&<p>No workspaces yet.</p>}</section>}
 {tab==="enquiries"&&<section className="admin-panel"><h2>Service enquiries</h2>{enquiries.map(e=><article className="admin-enquiry" key={e.id}><div><strong>{e.name} · {e.service}</strong><small>{e.email}{e.company?" · "+e.company:""} · {new Date(e.created_at).toLocaleString()}</small><p>{e.message}</p></div><select value={e.status} onChange={x=>changeStatus(e.id,x.target.value)}><option value="new">New</option><option value="in_review">In review</option><option value="contacted">Contacted</option><option value="closed">Closed</option></select></article>)}{!enquiries.length&&<p>No enquiries received.</p>}</section>}
 {tab==="trials"&&<section className="admin-panel"><h2>Workspace trials</h2>{trials.map(t=><article className="admin-row" key={t.workspace_id}><div><strong>{spaces.find(w=>w.id===t.workspace_id)?.name??t.workspace_id}</strong><small>Started {new Date(t.starts_at).toLocaleDateString()} · Ends {new Date(t.ends_at).toLocaleDateString()}</small></div><span>{t.status}</span></article>)}{!trials.length&&<p>No trial records yet.</p>}</section>}
 <p className="admin-foot"><ShieldCheck size={15}/> Customer files are not exposed in this console. Access is enforced by Supabase row-level security.</p></div></main>;
}