"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth/client";
import styles from "./login.module.css";

type UserSession = { name?: string | null; email?: string | null };

function GoogleMark() {
  return (
    <svg className={styles.googleIcon} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.91c-.58 2.96-2.25 5.48-4.73 7.18l7.63 5.91c4.45-4.11 7.17-10.17 7.17-17.56Z"/>
      <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.96 23.96 0 0 0 0 21.56l7.98-6.19Z"/>
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.89l-7.63-5.91c-2.12 1.45-4.84 2.3-8.28 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
    </svg>
  );
}

export default function LoginPage() {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    authClient.getSession().then(({ data }) => {
      if (active) setUser(data?.user ? { name: data.user.name, email: data.user.email } : null);
    }).catch(() => {
      if (active) setError("Could not check your login session. Please refresh and try again.");
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, []);

  async function googleSignIn() {
    setBusy(true);
    setError("");
    try {
      const requested = new URLSearchParams(window.location.search).get("redirectTo") || "/";
      const callbackURL = requested.startsWith("/") && !requested.startsWith("//") ? requested : "/";
      await authClient.signIn.social({ provider: "google", callbackURL });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in could not be started.");
      setBusy(false);
    }
  }

  async function signOut() {
    setBusy(true);
    setError("");
    try {
      await authClient.signOut();
      setUser(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign out.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/">
          <span className={styles.mark}><b>M</b></span>
          <span className={styles.brandName}>MNZ <strong>ESPORTS</strong></span>
        </Link>
        <Link className={styles.back} href="/">← BACK TO WEBSITE</Link>
      </header>

      <section className={styles.main}>
        <div className={styles.intro}>
          <div className={styles.kicker}>YOUR NEXT MATCH STARTS HERE</div>
          <h1>ENTER THE <span>ARENA.</span></h1>
          <p>One account. Your player profile, community updates and everything MNZ ESPORTS — all in one place.</p>
          <div className={styles.stats}>
            <div className={styles.stat}><strong>01</strong><span>PLAYER ACCOUNT</span></div>
            <div className={styles.stat}><strong>24/7</strong><span>COMMUNITY ACCESS</span></div>
            <div className={styles.stat}><strong>MNZ</strong><span>PLAY AS ONE</span></div>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelTop}>
            <span className={styles.panelLabel}>MNZ ESPORTS / PLAYER ACCESS</span>
            <span className={styles.online}><i /> SECURE SIGN-IN</span>
          </div>
          <h2>{loading ? "WELCOME BACK." : user ? "YOU'RE IN." : "PLAYER LOGIN."}</h2>
          {loading ? (
            <p className={styles.description}>Checking your account...</p>
          ) : user ? (
            <>
              <p className={styles.description}>Your MNZ ESPORTS account is connected.</p>
              <div className={styles.userState}>
                Signed in as <strong>{user.name || user.email}</strong>
                {user.email && <div className={styles.email}>{user.email}</div>}
              </div>
              <button className={styles.actionButton} type="button" onClick={signOut} disabled={busy}>
                {busy ? "SIGNING OUT..." : "SIGN OUT"}
              </button>
            </>
          ) : (
            <>
              <p className={styles.description}>Sign in securely with your Google account to access your MNZ ESPORTS account.</p>
              <button className={styles.googleButton} type="button" onClick={googleSignIn} disabled={busy}>
                <GoogleMark />
                <span>{busy ? "Connecting to Google..." : "Continue with Google"}</span>
              </button>
              <div className={styles.separator}>FAST. SIMPLE. SECURE.</div>
              <div className={styles.secure}>
                <svg className={styles.shield} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M12 3 19 6v5c0 4.5-2.9 8-7 10-4.1-2-7-5.5-7-10V6l7-3Z"/><path d="m9 12 2 2 4-4"/>
                </svg>
                <span>Secure Google authentication. Your password is never shared with MNZ ESPORTS.</span>
              </div>
            </>
          )}
          {error && <div className={styles.error} role="alert">{error}</div>}
          <div className={styles.panelFoot}><span>PLAYER PORTAL</span><span>POWERED BY MNZ ESPORTS</span></div>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} MNZ ESPORTS. ALL RIGHTS RESERVED.</span>
        <span><i /> BUILT FOR THE PLAYERS</span>
      </footer>
    </main>
  );
}
