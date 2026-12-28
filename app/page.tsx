"use client";

import { FormEvent, useState } from "react";

type RegistrationSuccess = {
  memberId: string;
  fullName: string;
  selectedGame: string;
  registeredAt?: string;
};

function downloadMemberCard(member: RegistrationSuccess) {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const background = ctx.createLinearGradient(0, 0, 1200, 700);
  background.addColorStop(0, "#080808");
  background.addColorStop(0.58, "#171719");
  background.addColorStop(1, "#310812");
  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1200, 700);

  ctx.save();
  ctx.globalAlpha = 0.13;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1;
  for (let x = 0; x < 1200; x += 48) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 700); ctx.stroke();
  }
  for (let y = 0; y < 700; y += 48) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1200, y); ctx.stroke();
  }
  ctx.restore();

  const glow = ctx.createRadialGradient(1050, 90, 20, 1050, 90, 520);
  glow.addColorStop(0, "rgba(239,35,60,.48)");
  glow.addColorStop(1, "rgba(239,35,60,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(500, 0, 700, 600);

  ctx.fillStyle = "#ef233c";
  ctx.fillRect(0, 0, 1200, 14);
  ctx.fillRect(0, 14, 18, 686);

  ctx.save();
  ctx.translate(1000, 620);
  ctx.rotate(-0.22);
  ctx.fillStyle = "rgba(255,255,255,.035)";
  ctx.font = "900 250px Arial";
  ctx.fillText("MNZ", 0, 0);
  ctx.restore();

  ctx.fillStyle = "#ef233c";
  ctx.fillRect(76, 76, 68, 68);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 52px Arial";
  ctx.fillText("M", 91, 128);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 34px Arial";
  ctx.fillText("MNZ", 164, 111);
  ctx.fillStyle = "#ef233c";
  ctx.fillText("ESPORTS", 258, 111);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.font = "600 16px Arial";
  ctx.letterSpacing = "5px";
  ctx.fillText("OFFICIAL COMMUNITY MEMBER", 78, 205);

  ctx.fillStyle = "rgba(255,255,255,.58)";
  ctx.font = "700 17px Arial";
  ctx.letterSpacing = "4px";
  ctx.fillText("MEMBER NAME", 80, 290);
  ctx.fillStyle = "#ffffff";
  let nameSize = 58;
  ctx.font = `800 ${nameSize}px Arial`;
  const safeName = member.fullName.toUpperCase();
  while (ctx.measureText(safeName).width > 1030 && nameSize > 30) {
    nameSize -= 2;
    ctx.font = `800 ${nameSize}px Arial`;
  }
  ctx.fillText(safeName, 80, 365);

  ctx.fillStyle = "rgba(255,255,255,.58)";
  ctx.font = "700 17px Arial";
  ctx.letterSpacing = "4px";
  ctx.fillText("UNIQUE MEMBER ID", 80, 455);
  ctx.fillStyle = "#ff4057";
  ctx.font = "800 48px Arial";
  ctx.letterSpacing = "2px";
  ctx.fillText(member.memberId, 80, 520);

  ctx.fillStyle = "rgba(255,255,255,.12)";
  ctx.fillRect(80, 570, 1040, 1);
  ctx.fillStyle = "rgba(255,255,255,.58)";
  ctx.font = "700 16px Arial";
  ctx.letterSpacing = "4px";
  ctx.fillText("CATEGORY / MAIN GAME", 80, 625);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 27px Arial";
  ctx.letterSpacing = "1px";
  ctx.fillText(member.selectedGame.toUpperCase(), 390, 625);

  const link = document.createElement("a");
  link.download = `MNZ-Member-${member.memberId}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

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

      setSuccess({
        memberId: result.memberId,
        fullName: String(payload.fullName),
        selectedGame: String(payload.selectedGame),
        registeredAt: result.registeredAt,
      });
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
              <div className="member-card-preview">
                <div className="member-card-topline">
                  <div className="member-card-brand"><span className="member-card-mark">M</span><strong>MNZ <b>ESPORTS</b></strong></div>
                  <span className="member-card-label">OFFICIAL MEMBER</span>
                </div>
                <div className="member-card-details">
                  <span>MEMBER NAME</span>
                  <strong className="member-card-name">{success.fullName}</strong>
                  <span>UNIQUE MEMBER ID</span>
                  <strong className="member-card-id">{success.memberId}</strong>
                </div>
                <div className="member-card-bottom">
                  <span>CATEGORY / MAIN GAME</span>
                  <strong>{success.selectedGame}</strong>
                </div>
                <div className="member-card-watermark">MNZ</div>
              </div>
              <button className="submit-button download-card-button" onClick={() => downloadMemberCard(success)} type="button">
                <span>DOWNLOAD MEMBER CARD · PNG</span>
                <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M10 2.5v10m0 0 4-4m-4 4-4-4M3 15v2h14v-2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="copy-button copy-member-id" onClick={() => navigator.clipboard?.writeText(success.memberId)}>COPY MEMBER ID</button>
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