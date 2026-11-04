import { AlertTriangle, BrainCircuit, ShieldCheck } from "lucide-react";

export default function Admin() {
  return (
    <main className="admin-shell">
      <header className="admin-nav">
        <a href="/" className="brand"><span className="brand-mark"><BrainCircuit/></span><span>SVCORE AI<small>Admin centre</small></span></a>
        <div className="editorial-links">
          <a href="/">Home</a><a href="/blog">Blog</a><a href="/founder">Founder</a><a href="/login">Login</a>
        </div>
      </header>
      <div className="admin-wrap">
        <span className="eyebrow">ADMIN · SECURITY STATUS</span>
        <h1>Workspace administration</h1>
        <p className="admin-lead">The admin area will manage accounts, workspaces, documents and access permissions after private workspace infrastructure is connected.</p>
        <div className="admin-warning"><AlertTriangle/> Customer document uploads are temporarily paused. The earlier prototype used one shared knowledge base, which is not suitable for private data from different customers.</div>
        <section className="admin-panel">
          <div className="admin-panel-icon"><ShieldCheck/></div>
          <h2>Before customer uploads are enabled</h2>
          <p>SVCORE AI needs working sign-in, a separate workspace for each account, server-side permission checks, private file storage and tested account-isolation rules. These controls are not active in this deployment.</p>
          <p><strong>Current status:</strong> No customer document upload is enabled from this admin page. Do not send passwords, OTPs or confidential files.</p>
        </section>
        <p className="admin-foot">This page is an honest setup-status screen, not a claim that the multi-user admin system is complete.</p>
      </div>
    </main>
  );
}
