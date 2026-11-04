import { ArrowLeft, BrainCircuit, ShieldCheck } from "lucide-react";

export default function Login() {
  return (
    <main className="login-shell">
      <div className="login-top">
        <a className="brand" href="/" aria-label="SVCORE AI home">
          <span className="brand-mark"><BrainCircuit size={23}/></span>
          <span>SVCORE AI<small>Your knowledge</small></span>
        </a>
      </div>
      <section className="login-card">
        <span className="eyebrow">ACCOUNT ACCESS</span>
        <h1>Sign in to your workspace.</h1>
        <p>SVCORE AI is being built so each person or organisation can use its own information in a separate workspace and receive answers based on the details it provides.</p>
        <div className="login-notice">
          <ShieldCheck size={20}/>
          <span><strong>Secure sign-in is not connected yet.</strong><br/>Google sign-in, email verification and private account storage are not active in this deployment. No password or OTP is requested or collected on this page.</span>
        </div>
        <p>For your safety, do not upload confidential customer documents or enter account credentials until private authentication and workspace isolation are enabled.</p>
        <div className="login-links">
          <a href="/blog">Read product notes</a>
          <a href="/admin">Admin</a>
          <a href="/founder">Founder</a>
        </div>
        <p><a className="login-back" href="/"><ArrowLeft size={15}/> Back to SVCORE AI</a></p>
      </section>
    </main>
  );
}
