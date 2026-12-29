"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth/client";

const OWNER_EMAIL = "kaniya2025@gmail.com";

export default function OwnerGoogleLogin() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    authClient.getSession().then(({ data }) => {
      if (!active || !data?.user?.email) return;
      if (data.user.email.toLowerCase() !== OWNER_EMAIL) {
        setError("This Google account does not have owner access. Sign in with the registered owner account.");
      }
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  async function signIn() {
    setBusy(true);
    setError("");
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: window.location.href,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Google sign-in could not be started.");
      setBusy(false);
    }
  }

  return (
    <div className="owner-google-login">
      {error && <div className="error-message" role="alert">{error}</div>}
      <button className="button button-red full-button" type="button" onClick={signIn} disabled={busy}>
        {busy ? "CONNECTING TO GOOGLE..." : "CONTINUE WITH GOOGLE ↗"}
      </button>
      <small>Only the registered MNZ ESPORTS owner Google account can access this dashboard.</small>
    </div>
  );
}
