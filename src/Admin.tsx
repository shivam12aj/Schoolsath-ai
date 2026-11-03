import { useState } from "react";
import { FileUp, Database, ShieldCheck, AlertTriangle, CheckCircle2, LoaderCircle } from "lucide-react";

export default function Admin() {
  const [token,setToken]=useState("");
  const [file,setFile]=useState<File|null>(null);
  const [status,setStatus]=useState("");
  const [busy,setBusy]=useState(false);
  const [storeId,setStoreId]=useState("");
  async function createStore(){
    setBusy(true);setStatus("");
    try{
      const r=await fetch("/api/knowledge-store",{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:"{}"});
      const d=await r.json(); if(!r.ok) throw new Error(d.error||"Setup failed");
      setStoreId(d.vectorStoreId);setStatus("Vector store created. Add its ID to Vercel as SVCORE_VECTOR_STORE_ID, then redeploy.");
    }catch(e){setStatus(e instanceof Error?e.message:"Setup failed");}finally{setBusy(false);}
  }
  async function upload(){
    if(!file)return;setBusy(true);setStatus("");
    try{
      const base64=await new Promise<string>((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(String(reader.result).split(",")[1]||"");reader.onerror=reject;reader.readAsDataURL(file);});
      const r=await fetch("/api/knowledge-upload",{method:"POST",headers:{Authorization:`Bearer ${token}`,"Content-Type":"application/json"},body:JSON.stringify({fileName:file.name,mimeType:file.type,base64})});
      const d=await r.json();if(!r.ok)throw new Error(d.error||"Upload failed");
      setStatus(`${d.message} File ID: ${d.fileId}`);setFile(null);
    }catch(e){setStatus(e instanceof Error?e.message:"Upload failed");}finally{setBusy(false);}
  }
  return <main className="admin-shell"><header className="admin-nav"><a href="/" className="brand"><span className="brand-mark">S</span><span>SVCORE AI<span className="brand-ai">AI</span><small>Personal knowledge workspace</small></span></a><div className="editorial-links"><a href="/">Home</a><a href="/blog">Blog</a><a href="/founder">Founder</a></div></header><div className="admin-wrap"><span className="eyebrow">CONTROL CENTRE · SETUP MODE</span><h1>Your knowledge workspace</h1><p className="admin-lead">Prepare documents and information that SVCORE AI can use to answer your questions. This setup console is protected by a server-side admin token.</p><div className="admin-warning"><AlertTriangle/> Do not upload real sensitive personal records, passwords, payment details or documents you are not authorised to upload in this prototype. Use documents you own or are authorized to upload.</div><section className="admin-panel"><div className="admin-panel-icon"><ShieldCheck/></div><h2>Administrator access</h2><label>Admin setup token<input type="password" autoComplete="off" value={token} onChange={e=>setToken(e.target.value)} placeholder="Enter SVCORE_ADMIN_TOKEN"/></label><p>The token is checked by the server. It is not stored in this browser.</p></section><section className="admin-panel"><div className="admin-panel-icon"><Database/></div><h2>1. Create knowledge base</h2><p>Creates a dedicated OpenAI vector store. After creation, add the returned ID to Vercel environment variables as <code>SVCORE_VECTOR_STORE_ID</code> and redeploy.</p><button disabled={!token||busy} onClick={createStore}>{busy?<LoaderCircle className="spin"/>:<Database/>} Create knowledge base</button>{storeId&&<div className="admin-result"><b>Vector Store ID</b><code>{storeId}</code><button className="copy-btn" onClick={()=>navigator.clipboard.writeText(storeId)}>Copy ID</button></div>}</section><section className="admin-panel"><div className="admin-panel-icon"><FileUp/></div><h2>2. Upload your documents</h2><p>Accepted formats: PDF, TXT, Markdown, DOCX and XLSX. Maximum encoded upload size: 12 MB per file.</p><label className="upload-zone"><FileUp/><b>{file?file.name:"Choose a document"}</b><span>PDF · Word · Excel · TXT · Markdown</span><input type="file" accept=".pdf,.txt,.md,.docx,.xlsx" onChange={e=>setFile(e.target.files?.[0]||null)}/></label><button disabled={!token||!file||busy} onClick={upload}>{busy?<LoaderCircle className="spin"/>:<FileUp/>} Upload to knowledge base</button></section>{status&&<div className="admin-status"><CheckCircle2/>{status}</div>}<p className="admin-foot">A document may take time to finish indexing. Test every answer against the original approved notice before relying on answers.</p></div></main>;
}
