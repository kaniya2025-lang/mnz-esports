"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type Member = {
  member_id: string; igid: string; ign: string; full_name: string; email: string; whatsapp_number: string;
  age: number; gaming_experience: string; selected_game: string; additional_information: string | null;
  registered_at: string; membership_status: "ACTIVE" | "CANCELLED";
};

export default function AdminPage() {
  const [password,setPassword]=useState(""); const [loggedIn,setLoggedIn]=useState(false);
  const [members,setMembers]=useState<Member[]>([]); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
  const [search,setSearch]=useState(""); const [filter,setFilter]=useState("ALL");
  const loadMembers=useCallback(async()=>{
    const response=await fetch("/api/admin/members"); const data=await response.json();
    if(!response.ok) throw new Error(data.error||"Could not load members.");
    setMembers(data.members); setLoggedIn(true);
  },[]);
  useEffect(()=>{ if(loggedIn) loadMembers().catch((err)=>setError(err.message)); },[loggedIn,loadMembers]);
  async function login(event:React.FormEvent<HTMLFormElement>){event.preventDefault();setBusy(true);setError("");try{const r=await fetch("/api/admin/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password})});const d=await r.json();if(!r.ok)throw new Error(d.error);setLoggedIn(true);setPassword("");}catch(e){setError(e instanceof Error?e.message:"Login failed.");}finally{setBusy(false);}}
  async function updateStatus(member:Member){const next=member.membership_status==="ACTIVE"?"CANCELLED":"ACTIVE";const confirmText=next==="CANCELLED"?"Cancel this member's membership? Their record will be kept.":"Reactivate this membership?";if(!window.confirm(confirmText))return;setError("");try{const r=await fetch("/api/admin/members",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({memberId:member.member_id,status:next})});const d=await r.json();if(!r.ok)throw new Error(d.error);await loadMembers();}catch(e){setError(e instanceof Error?e.message:"Update failed.");}}
  async function logout(){await fetch("/api/admin/login",{method:"DELETE"});setLoggedIn(false);setMembers([]);}
  const visible=members.filter(m=>(filter==="ALL"||m.membership_status===filter)&&[m.member_id,m.igid,m.ign,m.full_name,m.email,m.whatsapp_number,m.selected_game].join(" ").toLowerCase().includes(search.toLowerCase()));
  return <main className="admin-shell"><header className="site-header"><Link className="brand" href="/"><span className="brand-mark"><b>M</b></span><span className="brand-name">MNZ <strong>ESPORTS</strong></span></Link><Link className="back-link" href="/">← WEBSITE</Link></header>
    {!loggedIn?<section className="admin-login-wrap"><div className="admin-login-card"><div className="eyebrow"><i/> RESTRICTED ACCESS</div><h1>OWNER <span>LOGIN.</span></h1><p>Sign in to manage MNZ ESPORTS memberships and member records.</p><form onSubmit={login}><div className="field-group"><label htmlFor="adminPassword">OWNER PASSWORD</label><input id="adminPassword" type="password" value={password} onChange={e=>setPassword(e.target.value)} autoComplete="current-password" required/></div>{error&&<div className="error-message">{error}</div>}<button className="button button-red full-button" disabled={busy}>{busy?"SIGNING IN...":"ACCESS DASHBOARD ↗"}</button></form><small>Owner access only. Sessions expire automatically.</small></div></section>
    :<section className="admin-content"><div className="admin-heading"><div><div className="eyebrow"><i/> MEMBER CONTROL CENTER</div><h1>MEMBER <span>MANAGEMENT.</span></h1><p>Review registrations and control membership status. Cancelled records remain stored for history.</p></div><div className="admin-heading-actions"><Link className="button button-red" href="/admin/events">MANAGE EVENTS ↗</Link><Link className="button button-ghost" href="/admin/content">MANAGE WEBSITE CONTENT ↗</Link><button className="button button-ghost" onClick={logout}>SIGN OUT ↗</button></div></div>
      <div className="admin-stats"><div><span>TOTAL MEMBERS</span><strong>{members.length}</strong></div><div><span>ACTIVE</span><strong>{members.filter(m=>m.membership_status==="ACTIVE").length}</strong></div><div><span>CANCELLED</span><strong>{members.filter(m=>m.membership_status==="CANCELLED").length}</strong></div></div>
      <div className="member-tools"><input aria-label="Search members" placeholder="Search name, email or Member ID..." value={search} onChange={e=>setSearch(e.target.value)}/><select aria-label="Filter membership status" value={filter} onChange={e=>setFilter(e.target.value)}><option value="ALL">ALL MEMBERS</option><option value="ACTIVE">ACTIVE</option><option value="CANCELLED">CANCELLED</option></select><button className="button button-ghost" onClick={()=>loadMembers()}>REFRESH ↻</button></div>
      {error&&<div className="error-message">{error}</div>}
      <div className="member-table-wrap"><table className="member-table"><thead><tr><th>MEMBER</th><th>MEMBER ID</th><th>IGID / IGN</th><th>CONTACT</th><th>CATEGORY</th><th>REGISTERED</th><th>STATUS</th><th>ACTION</th></tr></thead><tbody>{visible.map(member=><tr key={member.member_id}><td><strong>{member.full_name}</strong><small>{member.age} years · {member.gaming_experience}</small></td><td className="member-id-cell">{member.member_id}</td><td>{member.igid}<small>{member.ign}</small></td><td>{member.email}<small>{member.whatsapp_number}</small></td><td>{member.selected_game}</td><td>{new Date(member.registered_at).toLocaleDateString()}</td><td><span className={"member-status "+member.membership_status.toLowerCase()}>{member.membership_status}</span></td><td><button className={"status-action "+(member.membership_status==="ACTIVE"?"cancel-action":"activate-action")} onClick={()=>updateStatus(member)}>{member.membership_status==="ACTIVE"?"CANCEL":"REACTIVATE"}</button></td></tr>)}</tbody></table>{visible.length===0&&<div className="empty-members">No members match this search.</div>}</div>
      <p className="admin-footnote">Select a member to view their details. Membership cancellation changes status only; it does not delete their registration history.</p>
    </section>}
    <footer className="site-footer"><span>© {new Date().getFullYear()} MNZ ESPORTS · PRIVATE ADMIN AREA</span><span className="footer-motto"><i/> SECURE MEMBER MANAGEMENT</span></footer></main>;
}
