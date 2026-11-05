import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { supabase, isSupabaseConfigured } from "./lib/supabase";
import { BrainCircuit, FileText, Upload, LogOut, BookOpen, ShieldCheck, LoaderCircle, Trash2 } from "lucide-react";
type Membership = { workspace_id:string; role:string; workspaces:{id:string;name:string}|null };
type Doc = { id:string; file_name:string; file_size:number|null; processing_status:string; created_at:string; storage_path:string };
type Trial = { starts_at:string; ends_at:string; status:string };
export default function Workspace(){
 const [user,setUser]=useState<User|null>(null),[members,setMembers]=useState<Membership[]>([]),[docs,setDocs]=useState<Doc[]>([]);
 const [busy,setBusy]=useState(true),[uploading,setUploading]=useState(false),[trialBusy,setTrialBusy]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState("");
 const [file,setFile]=useState<File|null>(null),[trial,setTrial]=useState<Trial|null>(null);
 const current=members[0];
 async function load(){
  setBusy(true);setError("");
  const {data:{user:u},error:ue}=await supabase.auth.getUser();
  if(ue||!u){window.location.assign("/login");return;}
  setUser(u);
  const {error:pe}=await supabase.from("profiles").upsert({id:u.id,email:u.email??null,display_name:String(u.user_metadata?.full_name??u.user_metadata?.name??"")},{onConflict:"id"});
  if(pe)setError("Profile sync: "+pe.message);
  let {data:m,error:me}=await supabase.from("workspace_members").select("workspace_id,role,workspaces(id,name)").eq("user_id",u.id);
  if(me){setError(me.message);setBusy(false);return;}
  let memberships=(m??[]) as unknown as Membership[];
  if(!memberships.length){
   const {data:w,error:we}=await supabase.from("workspaces").insert({name:(u.user_metadata?.full_name?String(u.user_metadata.full_name)+"'s workspace":"My workspace"),owner_id:u.id}).select("id,name").single();
   if(we||!w){setError("Workspace setup could not complete: "+(we?.message??"No workspace returned"));setBusy(false);return;}
   const {error:memberError}=await supabase.from("workspace_members").insert({workspace_id:w.id,user_id:u.id,role:"owner"});
   if(memberError){setError("Workspace membership could not be created: "+memberError.message);setBusy(false);return;}
   memberships=[{workspace_id:w.id,role:"owner",workspaces:w}];
  }
  setMembers(memberships);
  const workspaceId=memberships[0]?.workspace_id;
  if(!workspaceId){setError("No workspace is linked to this account.");setBusy(false);return;}
  const [d,t]=await Promise.all([
   supabase.from("documents").select("id,file_name,file_size,processing_status,created_at,storage_path").eq("workspace_id",workspaceId).order("created_at",{ascending:false}),
   supabase.from("workspace_trials").select("starts_at,ends_at,status").eq("workspace_id",workspaceId).maybeSingle()
  ]);
  if(d.error)setError(d.error.message);else setDocs((d.data??[]) as Doc[]);
  if(t.error)setError(t.error.message);else setTrial(t.data as Trial|null);
  setBusy(false);
 }
 useEffect(()=>{if(!isSupabaseConfigured){window.location.assign("/login");return;}void load();},[]);
 async function upload(){
  if(!file||!current||!user)return;
  if(file.size>15*1024*1024){setError("File size must be 15 MB or less.");return;}
  const allowed=["application/pdf","text/plain","text/csv","application/vnd.openxmlformats-officedocument.wordprocessingml.document","application/msword","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
  if(!allowed.includes(file.type)){setError("Please upload PDF, DOC, DOCX, XLSX, CSV or TXT files only.");return;}
  setUploading(true);setError("");setNotice("");
  const path=current.workspace_id+"/"+crypto.randomUUID()+"-"+file.name.replace(/[^a-zA-Z0-9._-]/g,"_");
  const {error:storageError}=await supabase.storage.from("workspace-documents").upload(path,file,{contentType:file.type,upsert:false});
  if(storageError){setError("Secure upload failed: "+storageError.message);setUploading(false);return;}
  const {data:row,error:recordError}=await supabase.from("documents").insert({workspace_id:current.workspace_id,uploaded_by:user.id,storage_path:path,file_name:file.name,mime_type:file.type,file_size:file.size,processing_status:"pending"}).select("id,file_name,file_size,processing_status,created_at,storage_path").single();
  if(recordError){await supabase.storage.from("workspace-documents").remove([path]);setError("File record could not be saved: "+recordError.message);}
  else{setDocs(old=>[row as Doc,...old]);setNotice("File stored in your private workspace. AI indexing is not active yet.");setFile(null);}
  setUploading(false);
 }
 async function remove(doc:Doc){
  if(!confirm("Delete this file from your workspace?"))return;
  const {error:storageError}=await supabase.storage.from("workspace-documents").remove([doc.storage_path]);
  if(storageError){setError(storageError.message);return;}
  const {error:recordError}=await supabase.from("documents").delete().eq("id",doc.id);
  if(recordError){setError(recordError.message);return;}
  setDocs(old=>old.filter(x=>x.id!==doc.id));setNotice("File deleted.");
 }
 async function startTrial(){
  if(!current||!user)return;
  setTrialBusy(true);setError("");
  const {data,error:trialError}=await supabase.from("workspace_trials").insert({workspace_id:current.workspace_id,started_by:user.id}).select("starts_at,ends_at,status").single();
  if(trialError)setError(trialError.message);else setTrial(data as Trial);
  setTrialBusy(false);
 }
 async function signOut(){await supabase.auth.signOut();window.location.assign("/login");}
 const format=(n:number|null)=>n===null?"—":n<1048576?(n/1024).toFixed(0)+" KB":(n/1048576).toFixed(1)+" MB";
 return <main className="workspace-shell"><header className="workspace-nav"><a className="brand" href="/"><span className="brand-mark"><BrainCircuit/></span><span>SVCORE AI<small>Knowledge workspace</small></span></a><nav><a href="/instructions"><BookOpen size={15}/> Guide</a><a href="/services">Services</a><button onClick={signOut}><LogOut size={15}/> Sign out</button></nav></header><div className="workspace-main"><div className="workspace-welcome"><div><span className="eyebrow">YOUR PRIVATE WORKSPACE</span><h1>Welcome{user?.user_metadata?.full_name?", "+String(user.user_metadata.full_name).split(" ")[0]:" back"}.</h1><p>{user?.email}</p></div><div className="workspace-secure"><ShieldCheck/> Private account</div></div>{error&&<div className="workspace-alert">{error}</div>}{notice&&<div className="workspace-notice">{notice}</div>}
 {busy?<div className="workspace-panel"><LoaderCircle className="spin"/> Loading your workspace…</div>:<><div className="workspace-stats"><article><span>Workspace</span><strong>{current?.workspaces?.name??"Not available"}</strong></article><article><span>Your role</span><strong>{current?.role??"—"}</strong></article><article><span>Documents</span><strong>{docs.length}</strong></article></div>
 <section className="workspace-panel workspace-trial"><div><span className="eyebrow">7-DAY STARTER TRIAL</span><h2>{trial?"Your trial is active":"Try SVCORE AI free"}</h2><p>{trial?"Trial ends "+new Date(trial.ends_at).toLocaleString()+". Billing and paid plan limits are not configured yet.":"Start a 7-day workspace trial. No payment is collected here. Full AI document search will become available after processing is enabled."}</p></div>{trial?<span className="trial-state">{trial.status}</span>:<button onClick={startTrial} disabled={trialBusy||!current}>{trialBusy?"Starting…":"Start free trial"}</button>}</section>
 <section className="workspace-panel"><div className="workspace-panel-head"><div><span className="eyebrow">KNOWLEDGE LIBRARY</span><h2>Your documents</h2><p>Upload files to your private workspace. Only workspace members with permission can access them.</p></div><FileText size={26}/></div><div className="workspace-upload"><label className="workspace-file"><Upload size={18}/><span>{file?file.name:"Choose a document"}</span><input type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.txt" onChange={e=>setFile(e.target.files?.[0]??null)}/></label><button onClick={upload} disabled={!file||uploading||!current}>{uploading?<LoaderCircle className="spin"/>:<Upload size={16}/>} {uploading?"Uploading…":"Upload file"}</button></div><small className="workspace-hint">PDF, DOC, DOCX, XLSX, CSV, TXT · Maximum 15 MB per file</small><div className="workspace-docs">{docs.length?docs.map(d=><article key={d.id}><FileText/><div><strong>{d.file_name}</strong><small>{format(d.file_size)} · Added {new Date(d.created_at).toLocaleDateString()}</small></div><span className="doc-status">{d.processing_status==="ready"?"Ready":d.processing_status==="failed"?"Failed":"Stored"}</span><button aria-label={"Delete "+d.file_name} onClick={()=>remove(d)}><Trash2 size={16}/></button></article>):<div className="workspace-empty">No documents yet. Upload your first file to start building your knowledge library.</div>}</div><div className="workspace-caution"><ShieldCheck size={18}/><span><strong>Transparent status:</strong> Secure file storage is connected. Document extraction, AI indexing and answers grounded in these uploads are not enabled yet. We will not pretend files are searchable until processing is verified.</span></div></section>
 <section className="workspace-panel workspace-next"><div><span className="eyebrow">GET STARTED</span><h2>Learn how to use SVCORE AI</h2><p>Follow the short guide to prepare documents and understand what is currently available.</p></div><a href="/instructions">Open user guide <BookOpen size={16}/></a></section></>}</div></main>;
}