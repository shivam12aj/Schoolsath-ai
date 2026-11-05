import { FormEvent, useEffect, useState } from "react";
import { ArrowLeft, BrainCircuit, CheckCircle2, Eye, EyeOff, LoaderCircle, LogOut, Mail, ShieldCheck } from "lucide-react";
import { supabase, isSupabaseConfigured } from "./lib/supabase";
import type { User } from "@supabase/supabase-js";

type Mode = "signin" | "signup" | "otp" | "reset";
type Workspace = { workspace_id: string; role: string; workspaces: { id: string; name: string } | null };

export default function Login() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | null>(null);
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loadingSession, setLoadingSession] = useState(true);
  const [resetMode, setResetMode] = useState(new URLSearchParams(window.location.search).get("mode") === "reset");

  useEffect(() => {
    if (!isSupabaseConfigured) { setLoadingSession(false); return; }
    let alive = true;
    supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!alive) return;
      if (sessionError) setError(sessionError.message);
      setUser(data.session?.user ?? null);
      setLoadingSession(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!alive) return;
      setUser(session?.user ?? null);
    });
    return () => { alive = false; listener.subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!user) { setWorkspaces([]); return; }
    let alive = true;
    supabase.from("workspace_members")
      .select("workspace_id, role, workspaces(id, name)")
      .eq("user_id", user.id)
      .then(({ data, error: queryError }) => {
        if (!alive) return;
        if (queryError) setError(queryError.message);
        else setWorkspaces((data ?? []) as unknown as Workspace[]);
      });
    return () => { alive = false; };
  }, [user]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true); setError(""); setMessage("");
    try {
      if (mode === "signup") {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { full_name: fullName.trim(), workspace_name: fullName.trim() ? fullName.trim() + "'s workspace" : "My workspace" }, emailRedirectTo: window.location.origin + "/login" }
        });
        if (authError) throw authError;
        if (data.session) setMessage("Account created. Your private workspace is being loaded.");
        else setMessage("Account created. Check your email and confirm your address before signing in.");
      } else if (mode === "signin") {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        setMessage("Signed in successfully.");
      } else if (mode === "otp") {
        const { error: authError } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: true, emailRedirectTo: window.location.origin + "/login" } });
        if (authError) throw authError;
        setMessage("A sign-in link/code request was sent if the email can receive messages. Check your inbox.");
      } else if (mode === "reset") {
        const { error: authError } = await supabase.auth.updateUser({ password });
        if (authError) throw authError;
        setResetMode(false); setMode("signin"); setMessage("Password updated. You can now sign in.");
        window.history.replaceState({}, "", "/login");
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Authentication failed. Please try again.");
    } finally { setBusy(false); }
  }

  async function requestPasswordReset() {
    setBusy(true); setError(""); setMessage("");
    try {
      const { error: authError } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: window.location.origin + "/login?mode=reset" });
      if (authError) throw authError;
      setMessage("If this email is registered, a password reset email will arrive shortly.");
    } catch (e) { setError(e instanceof Error ? e.message : "Could not request password reset."); }
    finally { setBusy(false); }
  }

  async function sendGoogle() {
    setBusy(true); setError(""); setMessage("");
    const { error: authError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + "/login", queryParams: { access_type: "offline", prompt: "select_account" } }
    });
    if (authError) { setError(authError.message); setBusy(false); }
  }

  async function verifyOtp(event: FormEvent) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const { error: authError } = await supabase.auth.verifyOtp({ email: email.trim(), token: otp.trim(), type: "email" });
      if (authError) throw authError;
      setMessage("Email verified and signed in.");
    } catch (e) { setError(e instanceof Error ? e.message : "The code could not be verified."); }
    finally { setBusy(false); }
  }

  async function signOut() {
    setBusy(true); setError("");
    const { error: authError } = await supabase.auth.signOut();
    if (authError) setError(authError.message);
    setBusy(false);
  }

  if (!isSupabaseConfigured) return <main className="login-shell"><section className="login-card"><span className="eyebrow">SETUP REQUIRED</span><h1>Authentication configuration missing.</h1><p>The Vercel build needs VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY for the intended SVCORE AI Supabase project. No credentials are collected on this page.</p><a className="login-back" href="/"><ArrowLeft size={15}/> Back to SVCORE AI</a></section></main>;
  if (loadingSession) return <main className="login-shell"><section className="login-card"><LoaderCircle className="spin"/><p>Checking your secure session…</p></section></main>;

  if (user && !resetMode) return <main className="login-shell"><div className="login-top"><a className="brand" href="/"><span className="brand-mark"><BrainCircuit size={23}/></span><span>SVCORE AI<small>Your knowledge</small></span></a></div><section className="login-card"><span className="eyebrow">YOUR ACCOUNT</span><h1>Welcome to your workspace.</h1><p>Signed in as <strong>{user.email}</strong></p><div className="login-notice"><ShieldCheck size={20}/><span>Your account is authenticated. Open your private workspace to manage your files and settings.</span></div><h2 className="workspace-heading">Your workspaces</h2>{workspaces.length ? workspaces.map(w=><article className="workspace-item" key={w.workspace_id}><strong>{w.workspaces?.name ?? "Workspace"}</strong><span>{w.role} · Private membership</span></article>) : <p>{error ? "Workspace details could not be loaded." : "Your first workspace will be created when you open the dashboard."}</p>}{error && <p className="auth-error" role="alert">{error}</p>}<a className="auth-button auth-primary" href="/workspace">Open my workspace</a><button className="auth-button auth-secondary" onClick={signOut} disabled={busy}><LogOut size={17}/> Sign out</button></section></main>;

  return <main className="login-shell"><div className="login-top"><a className="brand" href="/" aria-label="SVCORE AI home"><span className="brand-mark"><BrainCircuit size={23}/></span><span>SVCORE AI<small>Your knowledge</small></span></a></div><section className="login-card auth-card">
    <span className="eyebrow">SECURE ACCOUNT ACCESS</span>
    <h1>{resetMode || mode === "reset" ? "Choose a new password." : mode === "signup" ? "Create your workspace." : mode === "otp" ? "Sign in with email code." : "Sign in to your workspace."}</h1>
    <p>Use your own account to access your private SVCORE AI workspace. Your password is handled by Supabase Auth and is never stored in the application database.</p>
    <button className="auth-button google-button" onClick={sendGoogle} disabled={busy}><span className="google-g">G</span> Continue with Google</button>
    <div className="auth-divider"><span>or use email</span></div>
    <form onSubmit={mode === "otp" ? verifyOtp : submit}>
      {mode === "signup" && <label className="auth-label">Full name<input autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} required placeholder="Your name"/></label>}
      <label className="auth-label">Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required placeholder="you@example.com"/></label>
      {(mode === "signin" || mode === "signup" || mode === "reset") && <label className="auth-label">Password<div className="password-wrap"><input type={showPassword ? "text" : "password"} autoComplete={mode === "signin" ? "current-password" : "new-password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} placeholder="At least 8 characters"/><button type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={()=>setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></div></label>}
      {mode === "otp" && <label className="auth-label">Email code<input inputMode="numeric" autoComplete="one-time-code" value={otp} onChange={e=>setOtp(e.target.value)} required placeholder="Enter the code from your email"/></label>}
      <button className="auth-button auth-primary" disabled={busy}>{busy ? <LoaderCircle className="spin" size={17}/> : mode === "otp" ? <ShieldCheck size={17}/> : <Mail size={17}/>} {busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "otp" ? "Verify code" : mode === "reset" ? "Update password" : "Sign in"}</button>
    </form>
    {mode === "signin" && <div className="auth-actions"><button onClick={()=>{setMode("otp");setError("");setMessage("");}}>Use email OTP</button><button onClick={requestPasswordReset} disabled={!email.trim() || busy}>Forgot password?</button></div>}
    {mode === "otp" && <div className="auth-actions"><button onClick={()=>{setMode("signin");setError("");setMessage("");}}>Back to password login</button><button onClick={async()=>{setBusy(true);setError("");const {error:e}=await supabase.auth.signInWithOtp({email:email.trim(),options:{shouldCreateUser:true}});if(e)setError(e.message);else setMessage("A new email code/link has been requested.");setBusy(false);}} disabled={!email.trim() || busy}>Resend code</button></div>}
    {mode === "signup" && <div className="auth-actions"><button onClick={()=>{setMode("signin");setError("");setMessage("");}}>Already have an account? Sign in</button></div>}
    {mode === "signin" && <div className="auth-actions"><button onClick={()=>{setMode("signup");setError("");setMessage("");}}>Create a new account</button></div>}
    {resetMode && <div className="auth-actions"><button onClick={()=>{setResetMode(false);setMode("signin");window.history.replaceState({}, "", "/login");}}>Back to sign in</button></div>}
    {message && <p className="auth-success" role="status"><CheckCircle2 size={17}/>{message}</p>}
    {error && <p className="auth-error" role="alert">{error}</p>}
    <p className="auth-safety"><ShieldCheck size={15}/> Never share your password, OTP or recovery link with anyone.</p>
    <p><a className="login-back" href="/"><ArrowLeft size={15}/> Back to SVCORE AI</a></p>
  </section></main>;
}
