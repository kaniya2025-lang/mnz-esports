"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth/client";

type UserSession = { name?: string | null; email?: string | null };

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
    <main className="register-shell">
      <header className="site-header">
        <Link className="brand" href="/"><span className="brand-mark"><b>M</b></span><span className="brand-name">MNZ <strong>ESPORTS</strong></span></Link>
        <Link className="back-link" href="/">← BACK TO WEBSITE</Link>
      </header>
      <section className="admin-login-wrap">
        <div className="admin-login-card">
          <div className="eyebrow"><i /> MNZ ESPORTS COMMUNITY</div>
          <h1>PLAYER <span>LOGIN.</span></h1>
          {loading ? <p>Checking your account...</p> : user ? (
            <>
              <p>You are signed in as <strong>{user.name || user.email}</strong>.</p>
              <p className="privacy-note">{user.email}</p>
              <button className="button button-red full-button" type="button" onClick={signOut} disabled={busy}>{busy ? "SIGNING OUT..." : "SIGN OUT"}</button>
            </>
          ) : (
            <>
              <p>Sign in securely with your Google account to access your MNZ ESPORTS account.</p>
              <button className="button button-red full-button" type="button" onClick={googleSignIn} disabled={busy}>{busy ? "CONNECTING TO GOOGLE..." : "CONTINUE WITH GOOGLE ↗"}</button>
            </>
          )}
          {error && <div className="error-message" role="alert">{error}</div>}
          <Link className="button button-ghost full-button" href="/">BACK TO WEBSITE</Link>
        </div>
      </section>
      <footer className="site-footer"><span>© {new Date().getFullYear()} MNZ ESPORTS. ALL RIGHTS RESERVED.</span><span className="footer-motto"><i /> BUILT FOR THE PLAYERS</span></footer>
    </main>
  );
}
