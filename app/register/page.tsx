"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type MemberCard = { memberId: string; fullName: string; selectedGame: string };
const games = ["Valorant","PUBG Mobile","Free Fire","Mobile Legends: Bang Bang","Call of Duty: Mobile","Counter-Strike 2","Fortnite","Apex Legends","Other"];

function downloadCard(member: MemberCard) {
  const canvas = document.createElement("canvas"); canvas.width = 1200; canvas.height = 700;
  const ctx = canvas.getContext("2d"); if (!ctx) return;
  const bg = ctx.createLinearGradient(0,0,1200,700); bg.addColorStop(0,"#080808"); bg.addColorStop(.6,"#19191c"); bg.addColorStop(1,"#390914");
  ctx.fillStyle=bg; ctx.fillRect(0,0,1200,700); ctx.fillStyle="#ef233c"; ctx.fillRect(0,0,1200,14); ctx.fillRect(0,14,18,686);
  ctx.fillStyle="#ef233c"; ctx.fillRect(76,76,68,68); ctx.fillStyle="#fff"; ctx.font="900 52px Arial"; ctx.fillText("M",91,128);
  ctx.font="800 34px Arial"; ctx.fillText("MNZ",164,111); ctx.fillStyle="#ef233c"; ctx.fillText("ESPORTS",258,111);
  ctx.fillStyle="rgba(255,255,255,.55)"; ctx.font="700 17px Arial"; ctx.fillText("OFFICIAL COMMUNITY MEMBER",78,205);
  ctx.fillText("MEMBER NAME",80,290); ctx.fillStyle="#fff"; ctx.font="800 58px Arial"; let size=58; while(ctx.measureText(member.fullName.toUpperCase()).width>1030&&size>30){size-=2;ctx.font="800 "+size+"px Arial";} ctx.fillText(member.fullName.toUpperCase(),80,365);
  ctx.fillStyle="rgba(255,255,255,.55)"; ctx.font="700 17px Arial"; ctx.fillText("UNIQUE MEMBER ID",80,455); ctx.fillStyle="#ff4057"; ctx.font="800 48px Arial"; ctx.fillText(member.memberId,80,520);
  ctx.fillStyle="rgba(255,255,255,.16)"; ctx.fillRect(80,570,1040,1); ctx.fillStyle="rgba(255,255,255,.55)"; ctx.font="700 16px Arial"; ctx.fillText("CATEGORY / MAIN GAME",80,625); ctx.fillStyle="#fff"; ctx.font="800 27px Arial"; ctx.fillText(member.selectedGame.toUpperCase(),390,625);
  const link=document.createElement("a"); link.download="MNZ-Member-"+member.memberId+".png"; link.href=canvas.toDataURL("image/png"); link.click();
}

export default function RegisterPage() {
  const [busy,setBusy]=useState(false); const [error,setError]=useState(""); const [success,setSuccess]=useState<MemberCard|null>(null);
  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form=event.currentTarget; const values=new FormData(form);
    const payload={igid:values.get("igid"),gamingExperience:values.get("gamingExperience"),selectedGame:values.get("selectedGame"),ign:values.get("ign"),age:values.get("age"),whatsappNumber:values.get("whatsappNumber"),fullName:values.get("fullName"),email:values.get("email"),company:values.get("company")};
    try {
      const response=await fetch("/api/register",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
      const result=await response.json(); if(!response.ok) throw new Error(result.error||"Registration failed. Please try again.");
      setSuccess({memberId:result.memberId,fullName:String(payload.fullName),selectedGame:String(payload.selectedGame)}); form.reset();
    } catch(err) { setError(err instanceof Error?err.message:"Registration failed."); } finally { setBusy(false); }
  }
  return <main className="register-shell"><header className="site-header"><Link className="brand" href="/"><span className="brand-mark"><b>M</b></span><span className="brand-name">MNZ <strong>ESPORTS</strong></span></Link><Link className="back-link" href="/">← BACK TO WEBSITE</Link></header>
    <section className="register-layout"><div className="register-intro"><div className="eyebrow"><i/> OFFICIAL MEMBER SIGN-UP</div><h1>JOIN THE<br/><span>SQUAD.</span></h1><p>Drop your details below. Your player journey starts here. Every approved registration receives a unique MNZ ESPORTS Member ID.</p><div className="register-points"><span><b>01</b> YOUR DETAILS</span><span><b>02</b> UNIQUE MEMBER ID</span><span><b>03</b> JOIN THE COMMUNITY</span></div></div>
    <div className="register-form-wrap">{success?<section className="success-card" aria-live="polite"><div className="success-icon">✓</div><div className="form-kicker">REGISTRATION COMPLETE</div><h2>YOU'RE <span>ON THE ROSTER.</span></h2><p className="success-copy">Welcome to MNZ ESPORTS. Keep your Member ID safe.</p><div className="member-card-preview"><div className="member-card-topline"><div className="member-card-brand"><span className="member-card-mark">M</span><strong>MNZ <b>ESPORTS</b></strong></div><span className="member-card-label">OFFICIAL MEMBER</span></div><div className="member-card-details"><span>MEMBER NAME</span><strong className="member-card-name">{success.fullName}</strong><span>UNIQUE MEMBER ID</span><strong className="member-card-id">{success.memberId}</strong></div><div className="member-card-bottom"><span>CATEGORY / MAIN GAME</span><strong>{success.selectedGame}</strong></div><div className="member-card-watermark">MNZ</div></div><button className="button button-red full-button" onClick={()=>downloadCard(success)}>DOWNLOAD MEMBER CARD · PNG ↓</button><button className="copy-button" onClick={()=>navigator.clipboard?.writeText(success.memberId)}>COPY MEMBER ID</button><Link className="button button-ghost full-button" href="/">BACK TO WEBSITE</Link></section>
    :<section className="form-card"><div className="form-card-top"><div><div className="form-kicker">MNZ ESPORTS COMMUNITY</div><h2>MEMBER <span>REGISTRATION.</span></h2></div><div className="form-index">01<span>/01</span></div></div><p className="form-intro">Complete all required fields to register with the MNZ community.</p><form onSubmit={submit}>
      <div className="field-group"><label htmlFor="igid">IGID <span>*</span></label><input id="igid" name="igid" placeholder="Enter your IGID" minLength={1} maxLength={80} required/></div>
      <div className="field-group"><label htmlFor="gamingExperience">EXPERIENCE <span>*</span></label><select id="gamingExperience" name="gamingExperience" defaultValue="" required><option value="" disabled>Select your experience</option><option>Beginner</option><option>Less than 1 year</option><option>1–3 years</option><option>3–5 years</option><option>5+ years</option></select></div>
      <div className="field-group"><label htmlFor="selectedGame">CATEGORY <span>*</span></label><select id="selectedGame" name="selectedGame" defaultValue="" required><option value="" disabled>Choose your category</option>{games.map(game=><option key={game}>{game}</option>)}</select></div>
      <div className="field-group"><label htmlFor="ign">IGN <span>*</span></label><input id="ign" name="ign" placeholder="Enter your in-game name" maxLength={80} required/></div>
      <div className="field-row"><div className="field-group"><label htmlFor="age">AGE <span>*</span></label><input id="age" name="age" type="number" min="1" max="120" placeholder="Your age" required/></div><div className="field-group"><label htmlFor="whatsappNumber">MOBILE NU <span>*</span></label><input id="whatsappNumber" name="whatsappNumber" type="tel" placeholder="+94 7X XXX XXXX" autoComplete="tel" minLength={7} maxLength={30} required/></div></div>
      <div className="field-group"><label htmlFor="fullName">FULL NU <span>*</span></label><input id="fullName" name="fullName" placeholder="Enter your full name" autoComplete="name" minLength={2} maxLength={100} required/></div>
      <div className="field-group"><label htmlFor="email">EMAIL <span>*</span></label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required/></div>
      <div className="honeypot" aria-hidden="true"><label htmlFor="company">Company</label><input id="company" name="company" tabIndex={-1} autoComplete="off"/></div>
      {error&&<div className="error-message" role="alert">{error}</div>}<button className="button button-red full-button" type="submit" disabled={busy}>{busy?"SUBMITTING...":"SUBMIT REGISTRATION ↗"}</button><p className="privacy-note">Your details are sent securely to MNZ ESPORTS for membership management.</p>
    </form></section>}</div></section><footer className="site-footer"><span>© {new Date().getFullYear()} MNZ ESPORTS. ALL RIGHTS RESERVED.</span><span className="footer-motto"><i/> BUILT FOR THE PLAYERS</span></footer></main>;
}
