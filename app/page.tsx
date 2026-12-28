"use client";

import { FormEvent, useState } from "react";

type RegistrationSuccess = {
  memberId: string;
  registeredAt?: string;
};

const games = [
  "Valorant",
  "PUBG Mobile",
  "Free Fire",
  "Mobile Legends: Bang Bang",
  "Call of Duty: Mobile",
  "Counter-Strike 2",
  "Fortnite",
  "Apex Legends",
  "Other",
];

function BrandMark() {
  return (
    <div className="brand-mark" aria-hidden="true">
      <span>M</span>
      <i />
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState<RegistrationSuccess | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = event.currentTarget;
    const values = new FormData(form);

    const payload = {
      fullName: values.get("fullName"),
      email: values.get("email"),
      whatsappNumber: values.get("whatsappNumber"),
      age: values.get("age"),
      gamingExperience: values.get("gamingExperience"),
      selectedGame: values.get("selectedGame"),
      additionalInformation: values.get("additionalInformation"),
      company: values.get("company"),
    };

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setSuccess({ memberId: result.memberId, registeredAt: result.registeredAt });
      form.reset();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Registration failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#" aria-label="MNZ ESPORTS home">
          <BrandMark />
          <span className="brand-name">MNZ <b>ESPORTS</b></span>
        </a>
        <div className="topbar-right">
          <span className="status-dot" />
          <span className="community-label">COMMUNITY REGISTRATION</span>
          <span className="topbar-divider" />
          <span className="edition">EST. MMXXV</span>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> THE NEXT LEVEL STARTS HERE</div>
          <h1>PLAY BOLD.<br /><span>STAND OUT.</span></h1>
          <p className="hero-description">
            More than a team. It&apos;s a community built for players who show up,
            level up, and make every match count.
          </p>
          <div className="hero-meta">
            <div className="meta-item"><span className="meta-number">01</span><span>JOIN THE<br />COMMUNITY</span></div>
            <div className="meta-rule" />
            <div className="meta-item"><span className="meta-number">02</span><span>CLAIM YOUR<br />MEMBER ID</span></div>
            <div className="meta-rule" />
            <div className="meta-item"><span className="meta-number">03</span><span>MAKE YOUR<br />NEXT MOVE</span></div>
          </div>
          <div className="hero-watermark" aria-hidden="true">MNZ<span>.</span></div>
        </div>

        <div className="form-column" id="register">
          {success ? (
            <section className="success-card" aria-live="polite">
              <div className="success-icon">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.5 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div className="form-kicker">REGISTRATION COMPLETE</div>
              <h2>YOU&apos;RE<br /><span>ON THE ROSTER.</span></h2>
              <p className="success-copy">Welcome to the MNZ ESPORTS community. Keep your Member ID safe.</p>
              <div className="member-id-box">
                <span>YOUR MEMBER ID</span>
                <strong>{success.memberId}</strong>
                <button type="button" className="copy-button" onClick={() => navigator.clipboard?.writeText(success.memberId)}>COPY ID</button>
              </div>
              <button className="submit-button secondary-button" onClick={() => setSuccess(null)} type="button">BACK TO HOME <ArrowIcon /></button>
            </section>
          ) : (
            <section className="form-card">
              <div className="form-card-top">
                <div>
                  <div className="form-kicker">OFFICIAL MEMBER SIGN-UP</div>
                  <h2>JOIN THE <span>SQUAD.</span></h2>
                </div>
                <div className="form-index">01<span>/01</span></div>
              </div>
              <p className="form-intro">Drop your details below. Your player journey starts with one form.</p>

              <form onSubmit={handleSubmit}>
                <div className="field-group">
                  <label htmlFor="fullName">FULL NAME <span>*</span></label>
                  <input id="fullName" name="fullName" type="text" placeholder="Enter your full name" autoComplete="name" minLength={2} maxLength={100} required />
                </div>
                <div className="field-row">
                  <div className="field-group">
                    <label htmlFor="email">EMAIL ADDRESS <span>*</span></label>
                    <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
                  </div>
                  <div className="field-group">
                    <label htmlFor="whatsappNumber">WHATSAPP NUMBER <span>*</span></label>
                    <input id="whatsappNumber" name="whatsappNumber" type="tel" placeholder="+94 7X XXX XXXX" autoComplete="tel" minLength={7} maxLength={30} required />
                  </div>
                </div>
                <div className="field-row">
                  <div className="field-group">
                    <label htmlFor="age">AGE <span>*</span></label>
                    <input id="age" name="age" type="number" placeholder="Your age" min="1" max="120" required />
                  </div>
                  <div className="field-group">
                    <label htmlFor="gamingExperience">GAMING EXPERIENCE <span>*</span></label>
                    <select id="gamingExperience" name="gamingExperience" defaultValue="" required>
                      <option value="" disabled>Select experience</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Less than 1 year">Less than 1 year</option>
                      <option value="1–3 years">1–3 years</option>
                      <option value="3–5 years">3–5 years</option>
                      <option value="5+ years">5+ years</option>
                    </select>
                  </div>
                </div>
                <div className="field-group">
                  <label htmlFor="selectedGame">MAIN GAME <span>*</span></label>
                  <select id="selectedGame" name="selectedGame" defaultValue="" required>
                    <option value="" disabled>Choose your game</option>
                    {games.map((game) => <option value={game} key={game}>{game}</option>)}
                  </select>
                </div>
                <div className="field-group">
                  <label htmlFor="additionalInformation">ANYTHING ELSE? <span className="optional">(OPTIONAL)</span></label>
                  <textarea id="additionalInformation" name="additionalInformation" placeholder="Your in-game name, rank, role, or anything you want us to know..." rows={3} maxLength={1000} />
                </div>
                <div className="honeypot" aria-hidden="true">
                  <label htmlFor="company">Company</label>
                  <input id="company" name="company" tabIndex={-1} autoComplete="off" />
                </div>
                {error && <div className="error-message" role="alert">{error}</div>}
                <button className="submit-button" type="submit" disabled={isSubmitting}>
                  <span>{isSubmitting ? "SUBMITTING..." : "SUBMIT REGISTRATION"}</span>
                  <ArrowIcon />
                </button>
                <p className="privacy-note">By registering, you agree to be contacted about MNZ ESPORTS community updates.</p>
              </form>
            </section>
          )}
          <div className="form-footnote"><span>SECURE REGISTRATION</span><span>POWERED BY MNZ ESPORTS</span></div>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} MNZ ESPORTS. ALL RIGHTS RESERVED.</span>
        <span className="footer-center"><i /> BUILT FOR THE PLAYERS</span>
        <a href="#register">BECOME A MEMBER <ArrowIcon /></a>
      </footer>
    </main>
  );
}