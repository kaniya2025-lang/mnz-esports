"use client";

import Link from "next/link";
import OwnerGoogleLogin from "@/app/components/owner-google-login";
import { authClient } from "@/lib/auth/client";
import { useCallback, useEffect, useMemo, useState } from "react";

type Member = {
  member_id: string;
  igid: string;
  ign: string;
  full_name: string;
  email: string;
  whatsapp_number: string;
  age: number;
  gaming_experience: string;
  selected_game: string;
  additional_information: string | null;
  registered_at: string;
  membership_status: "ACTIVE" | "CANCELLED";
  status_updated_at: string;
};

const OWNER_EMAIL = "kaniya2025@gmail.com";

function csvCell(value: unknown) {
  const text = String(value ?? "");
  return '"' + text.replace(/"/g, '""') + '"';
}

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [members, setMembers] = useState<Member[]>([]);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMembers = useCallback(async () => {
    const response = await fetch("/api/admin/members", { cache: "no-store" });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not load members.");
    setMembers(data.members);
    setLoggedIn(true);
    setError("");
  }, []);

  useEffect(() => {
    let active = true;
    authClient.getSession().then(({ data }) => {
      if (!active) return;
      const email = data?.user?.email?.trim().toLowerCase();
      if (email !== OWNER_EMAIL) {
        setLoggedIn(false);
        setLoading(false);
        if (email) setError("This Google account does not have owner access. Sign in with the registered owner account.");
        return;
      }
      loadMembers().catch((err) => setError(err instanceof Error ? err.message : "Could not load members."))
        .finally(() => { if (active) setLoading(false); });
    }).catch(() => {
      if (active) {
        setLoading(false);
        setError("Could not verify your owner session. Please sign in again.");
      }
    });
    return () => { active = false; };
  }, [loadMembers]);

  async function updateStatus(member: Member) {
    const next = member.membership_status === "ACTIVE" ? "CANCELLED" : "ACTIVE";
    const confirmText = next === "CANCELLED"
      ? "Cancel this member's membership? Their registration record will be kept."
      : "Reactivate this membership?";
    if (!window.confirm(confirmText)) return;
    setError("");
    try {
      const response = await fetch("/api/admin/members", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId: member.member_id, status: next }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update membership.");
      await loadMembers();
      setSelectedMember((current) => current?.member_id === member.member_id
        ? { ...current, membership_status: next, status_updated_at: new Date().toISOString() }
        : current);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    }
  }

  async function logout() {
    await authClient.signOut();
    setLoggedIn(false);
    setMembers([]);
    setSelectedMember(null);
  }

  const visible = useMemo(() => members.filter((member) =>
    (filter === "ALL" || member.membership_status === filter) &&
    [
      member.member_id, member.igid, member.ign, member.full_name, member.email,
      member.whatsapp_number, member.selected_game, member.gaming_experience,
    ].join(" ").toLowerCase().includes(search.toLowerCase())
  ), [members, filter, search]);

  function exportMembers() {
    const headers = ["Member ID", "IGID", "EXPERIENCE", "CATEGORY", "IGN", "AGE", "MOBILE NU", "FULL NU", "EMAIL", "ADDITIONAL INFORMATION", "REGISTERED AT", "STATUS"];
    const rows = visible.map((member) => [
      member.member_id, member.igid, member.gaming_experience, member.selected_game,
      member.ign, member.age, member.whatsapp_number, member.full_name, member.email,
      member.additional_information, member.registered_at, member.membership_status,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "mnz-esports-members.csv";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="admin-shell">
      <header className="site-header">
        <Link className="brand" href="/">
          <span className="brand-mark"><b>M</b></span>
          <span className="brand-name">MNZ <strong>ESPORTS</strong></span>
        </Link>
        <Link className="back-link" href="/">← WEBSITE</Link>
      </header>

      {loading ? (
        <section className="admin-login-wrap"><div className="admin-login-card"><div className="eyebrow"><i /> SECURE OWNER ACCESS</div><h1>CHECKING <span>ACCESS.</span></h1><p>Verifying your owner Google account...</p></div></section>
      ) : !loggedIn ? (
        <section className="admin-login-wrap">
          <div className="admin-login-card">
            <div className="eyebrow"><i /> RESTRICTED ACCESS</div>
            <h1>OWNER <span>LOGIN.</span></h1>
            <p>Sign in with {OWNER_EMAIL} to access MNZ ESPORTS member records.</p>
            <OwnerGoogleLogin />
            {error && <div className="error-message">{error}</div>}
          </div>
        </section>
      ) : (
        <section className="admin-content">
          <div className="admin-heading">
            <div>
              <div className="eyebrow"><i /> PRIVATE OWNER CONTROL CENTER</div>
              <h1>MEMBER <span>MANAGEMENT.</span></h1>
              <p>View every registration, open complete member profiles, search records and export your member list.</p>
            </div>
            <div className="admin-heading-actions">
              <Link className="button button-red" href="/admin/events">MANAGE EVENTS ↗</Link>
              <Link className="button button-ghost" href="/admin/content">MANAGE WEBSITE CONTENT ↗</Link>
              <button className="button button-ghost" onClick={logout}>SIGN OUT ↗</button>
            </div>
          </div>

          <div className="admin-stats">
            <div><span>TOTAL MEMBERS</span><strong>{members.length}</strong></div>
            <div><span>ACTIVE</span><strong>{members.filter((member) => member.membership_status === "ACTIVE").length}</strong></div>
            <div><span>CANCELLED</span><strong>{members.filter((member) => member.membership_status === "CANCELLED").length}</strong></div>
          </div>

          <div className="member-tools">
            <input aria-label="Search members" placeholder="Search Member ID, IGID, IGN, name or email..." value={search} onChange={(event) => setSearch(event.target.value)} />
            <select aria-label="Filter membership status" value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="ALL">ALL MEMBERS</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <button className="button button-ghost" onClick={() => loadMembers().catch((err) => setError(err.message))}>REFRESH ↻</button>
            <button className="button button-red" onClick={exportMembers}>EXPORT CSV ↓</button>
          </div>

          {error && <div className="error-message">{error}</div>}

          <div className="member-table-wrap">
            <table className="member-table">
              <thead><tr><th>MEMBER</th><th>MEMBER ID</th><th>IGID / IGN</th><th>CONTACT</th><th>CATEGORY</th><th>REGISTERED</th><th>STATUS</th><th>DETAILS</th></tr></thead>
              <tbody>
                {visible.map((member) => (
                  <tr key={member.member_id}>
                    <td><strong>{member.full_name}</strong><small>{member.age} years · {member.gaming_experience}</small></td>
                    <td className="member-id-cell">{member.member_id}</td>
                    <td>{member.igid}<small>{member.ign}</small></td>
                    <td>{member.email}<small>{member.whatsapp_number}</small></td>
                    <td>{member.selected_game}</td>
                    <td>{new Date(member.registered_at).toLocaleDateString()}</td>
                    <td><span className={"member-status " + member.membership_status.toLowerCase()}>{member.membership_status}</span></td>
                    <td><button className="status-action" onClick={() => setSelectedMember(member)}>VIEW DETAILS ↗</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {visible.length === 0 && <div className="empty-members">No members match this search.</div>}
          </div>
          <p className="admin-footnote">Registration records are retained when a membership is cancelled. Select VIEW DETAILS to see every submitted field.</p>
        </section>
      )}

      {selectedMember && (
        <div className="member-detail-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedMember(null); }}>
          <section className="member-detail-panel" role="dialog" aria-modal="true" aria-labelledby="member-detail-title">
            <div className="member-detail-top">
              <div><div className="eyebrow"><i /> COMPLETE REGISTRATION RECORD</div><h2 id="member-detail-title">MEMBER <span>PROFILE.</span></h2></div>
              <button className="member-detail-close" onClick={() => setSelectedMember(null)} aria-label="Close member details">×</button>
            </div>
            <div className="member-detail-id"><span>UNIQUE MEMBER ID</span><strong>{selectedMember.member_id}</strong><span className={"member-status " + selectedMember.membership_status.toLowerCase()}>{selectedMember.membership_status}</span></div>
            <div className="member-detail-grid">
              <div><span>IGID</span><strong>{selectedMember.igid || "—"}</strong></div>
              <div><span>EXPERIENCE</span><strong>{selectedMember.gaming_experience || "—"}</strong></div>
              <div><span>CATEGORY</span><strong>{selectedMember.selected_game || "—"}</strong></div>
              <div><span>IGN</span><strong>{selectedMember.ign || "—"}</strong></div>
              <div><span>AGE</span><strong>{selectedMember.age}</strong></div>
              <div><span>MOBILE NU</span><strong>{selectedMember.whatsapp_number || "—"}</strong></div>
              <div><span>FULL NU</span><strong>{selectedMember.full_name || "—"}</strong></div>
              <div><span>EMAIL</span><strong>{selectedMember.email || "—"}</strong></div>
              <div className="member-detail-wide"><span>ADDITIONAL INFORMATION</span><p>{selectedMember.additional_information || "No additional information submitted."}</p></div>
              <div><span>REGISTERED DATE</span><strong>{new Date(selectedMember.registered_at).toLocaleString()}</strong></div>
              <div><span>STATUS LAST UPDATED</span><strong>{new Date(selectedMember.status_updated_at).toLocaleString()}</strong></div>
            </div>
            <div className="member-detail-actions">
              <button className={"button " + (selectedMember.membership_status === "ACTIVE" ? "button-ghost" : "button-red")} onClick={() => updateStatus(selectedMember)}>
                {selectedMember.membership_status === "ACTIVE" ? "CANCEL MEMBERSHIP" : "REACTIVATE MEMBERSHIP"}
              </button>
              <button className="button button-ghost" onClick={() => setSelectedMember(null)}>CLOSE</button>
            </div>
          </section>
        </div>
      )}

      <footer className="site-footer"><span>© {new Date().getFullYear()} MNZ ESPORTS · PRIVATE ADMIN AREA</span><span className="footer-motto"><i /> SECURE MEMBER MANAGEMENT</span></footer>
    </main>
  );
}
