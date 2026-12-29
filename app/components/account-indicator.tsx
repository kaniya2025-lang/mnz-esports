"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth/client";
import styles from "./account-indicator.module.css";

type SignedInUser = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export default function AccountIndicator() {
  const [user, setUser] = useState<SignedInUser | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    authClient.getSession()
      .then(({ data }) => {
        if (active && data?.user) {
          setUser({
            name: data.user.name,
            email: data.user.email,
            image: data.user.image,
          });
        }
      })
      .catch(() => undefined);
    return () => { active = false; };
  }, []);

  async function signOut() {
    setBusy(true);
    try {
      await authClient.signOut();
      setUser(null);
      setOpen(false);
      window.location.reload();
    } catch {
      setBusy(false);
    }
  }

  if (!user) return null;

  const label = user.name || user.email || "MNZ Player";
  const initials = label.trim().split(/\\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  return (
    <div className={styles.root}>
      {open && (
        <div className={styles.popover}>
          <div className={styles.popoverHeading}>SIGNED IN ACCOUNT</div>
          <div className={styles.identity}>
            {user.image ? <img className={styles.largeAvatar} src={user.image} alt="" referrerPolicy="no-referrer" /> : <span className={styles.largeFallback}>{initials}</span>}
            <div className={styles.identityText}>
              <strong>{user.name || "MNZ Player"}</strong>
              <span>{user.email}</span>
            </div>
          </div>
          <button className={styles.signOut} type="button" onClick={signOut} disabled={busy}>
            {busy ? "SIGNING OUT..." : "SIGN OUT"}
          </button>
        </div>
      )}
      <button className={styles.pill} type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label="Show signed-in account">
        {user.image ? <img className={styles.avatar} src={user.image} alt="" referrerPolicy="no-referrer" /> : <span className={styles.fallback}>{initials}</span>}
        <span className={styles.pillText}>
          <span className={styles.status}><i /> SIGNED IN</span>
          <strong>{user.name || user.email}</strong>
        </span>
        <span className={styles.chevron}>{open ? "⌄" : "⌃"}</span>
      </button>
    </div>
  );
}
