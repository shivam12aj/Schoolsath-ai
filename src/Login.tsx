import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { ArrowLeft, BrainCircuit, CheckCircle2, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./supabase";

type Mode = "signin" | "signup" | "otp" | "reset";

export default function Login() {
  const [mode,setMode]=useState<Mode>("signin");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [otp,setOtp]=useState("");
  const [showPassword,setShowPassword]=useState(false);
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [session,setSession]=useState<Session|null>(null);
  const [workspace,setWorkspace]=useState("");
  const clear=()=>{setError("");setMessage("");};

  useEffect(()=>{
    let alive=true;
    supabase.auth.getSession().then(({data})=>{if(alive)setSession(data.session);});
    const {data:listener}=supabase.auth.onAuthStateChange((_event,next)=>{if(alive)setSession(next);});
    return ()=>{alive=false;listener.subscription.unsubscribe();};
  },[]);

  useEffect(()=>{
    if(!session?.user){setWorkspace("");return;}
    let alive=true;
    supabase.from("workspace_members").select("workspace_id, workspaces(name)").eq("user_id",session.user.id)
      .then(({data,error:queryError})=>{
        if(!alive)return;
        if(queryError){setError(queryError.message);return;}
        const first=data?.[0] as {workspaces?:{name?:string}|{name?:string}[]}|undefined;
        const w=first?.workspaces;
        setWorkspace(Array.isArray(w)?w[0]?.name??"Your workspace":w?.name??"Your workspace");
      });
    return ()=>{alive=false;};
  },[session?.user.id]);

  const run=async(action:()=>Promise<{error:{message:string}|null}>,success:string)=>{
    setBusy(true);clear();
    try{const result=await action();if(result.error)throw new Error(result.error.message);setMessage(success);}
    catch(e){setError(e instanceof Error?e.message:"Something went wrong. Please try again.");}
    finally{setBusy(false);}
  };

  const submitPassword=async(e:FormEvent)=>{
    e.preventDefault();
    if(mode==="signup"){
      await run(()=>supabase.auth.signUp({email,password,options:{data:{workspace_name:"My workspace"},emailRedirectTo:window.location.origin+"/login"}}),
        "Account request submitted. Check your email to confirm your address.");
    }else{
      await run(()=>supabase.auth.signInWithPassword({email,password}),"Signed in successfully.");
    }
  };
  const sendOtp=async(e:FormEvent)=>{
    e.preventDefault();
    await run(()=>supabase.auth.signInWithOtp({email,options:{shouldCreateUser:true}}),"A verification code has been requested. Check your email and enter the 6-digit code.");
    setMode("otp");
  };
  const verifyOtp=async(e:FormEvent)=>{
    e.preventDefault();
    await run(()=>supabase.auth.verifyOtp({email,token:otp,type:"email"}),"Email verified. You are signed in.");
  };
  const google=async()=>{
    setBusy(true);clear();
    const {error:oauthError}=await supabase.auth.signInWithOAuth({provider:"google",options:{redirectTo:window.location.origin+"/login"}});
    if(oauthError){setError(oauthError.message);setBusy(false);}
  };
  const reset=async(e:FormEvent)=>{
    e.preventDefault();
    await run(()=>supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin+"/login"}),"Password reset email requested. Check your inbox.");
  };
  const signOut=async()=>{
    await run(()=>supabase.auth.signOut(),"You have signed out.");
    setSession(null);
  };

  if(session){
    return <main className="login-shell"><div className="login-top"><a className="brand" href="/"><span className="brand-mark"><BrainCircuit size={23}/></span><span>SVCORE AI<small>Your knowledge</small></span></a></div>
      <section className="login-card"><span className="eyebrow">YOUR ACCOUNT</span><h1>Welcome to your workspace.</h1><p>Signed in as <strong>{session.user.email}</strong></p>
        <div className="login-notice"><CheckCircle2 size={20}/><span><strong>{workspace||"Setting up your workspace…"}</strong><br/>Your account is authenticated. Workspace document processing and AI retrieval are still being connected.</span></div>
        <button className="auth-primary" onClick={()=>window.location.assign("/admin")}>Open workspace status</button>
        <button className="auth-secondary" onClick={signOut} disabled={busy}>Sign out</button>
        <p><a className="login-back" href="/"><ArrowLeft size={15}/> Back to SVCORE AI</a></p>
      </section></main>;
  }

  const heading=mode==="signup"?"Create your account.":mode==="otp"?"Verify your email.":mode==="reset"?"Reset your password.":"Welcome back.";
  return <main className="login-shell">
    <div className="login-top"><a className="brand" href="/" aria-label="SVCORE AI home"><span className="brand-mark"><BrainCircuit size={23}/></span><span>SVCORE AI<small>Your knowledge</small></span></a></div>
    <section className="login-card">
      <span className="eyebrow">YOUR PERSONAL KNOWLEDGE WORKSPACE</span><h1>{heading}</h1>
      <p>Use your own information. Get answers grounded in the details you provide.</p>
      {mode!=="otp"&&mode!=="reset"&&<button className="auth-google" onClick={google} disabled={busy}><span className="google-g">G</span> Continue with Google</button>}
      {mode!=="otp"&&mode!=="reset"&&<div className="auth-divider"><span>or continue with email</span></div>}
      {(mode==="signin"||mode==="signup")&&<form className="auth-form" onSubmit={submitPassword}>
        <label>Email address</label><div className="auth-input"><Mail size={17}/><input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div>
        <label>Password</label><div className="auth-input"><LockKeyhole size={17}/><input type={showPassword?"text":"password"} autoComplete={mode==="signup"?"new-password":"current-password"} minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/><button type="button" className="auth-eye" onClick={()=>setShowPassword(v=>!v)} aria-label="Toggle password visibility">{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div>
        {mode==="signin"&&<button type="button" className="auth-text-button" onClick={()=>{clear();setMode("reset");}}>Forgot password?</button>}
        <button className="auth-primary" type="submit" disabled={busy}>{busy?<LoaderCircle className="spin" size={17}/>:null}{mode==="signup"?"Create account":"Sign in"}</button>
      </form>}
      {mode==="otp"&&<form className="auth-form" onSubmit={verifyOtp}>
        <label>Email address</label><div className="auth-input"><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div>
        <label>6-digit email code</label><div className="auth-input"><LockKeyhole size={17}/><input inputMode="numeric" pattern="[0-9]{6}" maxLength={6} required value={otp} onChange={e=>setOtp(e.target.value.replace(/\D/g,"").slice(0,6))} placeholder="Enter code"/></div>
        <button className="auth-primary" type="submit" disabled={busy||otp.length!==6}>Verify code</button><button type="button" className="auth-text-button" onClick={sendOtp}>Resend code</button>
      </form>}
      {mode==="reset"&&<form className="auth-form" onSubmit={reset}>
        <label>Email address</label><div className="auth-input"><Mail size={17}/><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></div>
        <button className="auth-primary" type="submit" disabled={busy}>Send password reset email</button>
      </form>}
      {error&&<div className="auth-error" role="alert">{error}</div>}
      {message&&<div className="auth-success" role="status">{message}</div>}
      <div className="auth-switch">{mode==="signin"?<>New to SVCORE AI? <button onClick={()=>{clear();setMode("signup");}}>Create account</button></>:mode==="signup"?<>Already registered? <button onClick={()=>{clear();setMode("signin");}}>Sign in</button></>:<button onClick={()=>{clear();setMode("signin");}}>Back to sign in</button>}</div>
      {mode!=="otp"&&<button className="auth-text-button auth-otp-link" onClick={()=>{clear();setMode("otp");}}>Continue with email OTP</button>}
      <div className="login-notice"><ShieldCheck size={19}/><span>Authentication is being connected. Do not upload confidential files until document processing and access checks are enabled.</span></div>
      <p><a className="login-back" href="/"><ArrowLeft size={15}/> Back to SVCORE AI</a></p>
    </section></main>;
}
