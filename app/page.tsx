import Link from "next/link";
import UpcomingEvents from "@/app/components/upcoming-events";
import SiteShowcase from "@/app/components/site-showcase";
import navStyles from "@/app/components/home-nav.module.css";

const gameScenes = [
  { id: "7723713795247541525", type: "photo", title: "MNZ MOMENTS", game: "FROM TIKTOK" },
  { id: "7713243001325096244", type: "photo", title: "BEHIND THE SCENES", game: "FROM TIKTOK" },
  { id: "7645317006450855189", type: "video", title: "THE GAME NEVER STOPS", game: "VIDEO" },
  { id: "7641635377287073045", type: "photo", title: "COMMUNITY HIGHLIGHTS", game: "FROM TIKTOK" },
  { id: "7640913277760834836", type: "video", title: "LIVE THE GAME", game: "VIDEO" },
];

function Brand() {
  return <Link className="brand" href="/" aria-label="MNZ ESPORTS home"><span className="brand-mark"><img src="/WhatsApp%20Image%202026-12-28%20at%205.27.39%20PM.jpeg" alt="MNZ ESPORTS snake logo" /></span><span className="brand-name">MNZ <strong>ESPORTS</strong></span></Link>;
}

function GoogleMark() {
  return <svg className={navStyles.google} viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.62 5.91c4.45-4.1 7.15-10.14 7.15-17.56Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.88.93 7.55 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.89l-7.62-5.91c-2.12 1.42-4.84 2.27-8.28 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>;
}

export default function Home() {
  const heroVideo = process.env.NEXT_PUBLIC_HERO_VIDEO_URL;
  return (
    <main className="home-shell">
      <header className="site-header">
        <Brand />
        <nav className={`main-nav ${navStyles.nav}`} aria-label="Main navigation">
          <a href="#events">EVENTS</a><a href="#players">PLAYERS</a><a href="#crew">CREW</a><a href="#collabs">COLLABORATIONS</a>
          <Link className={navStyles.login} href="/login"><GoogleMark /><span>LOGIN</span><i className={navStyles.arrow}>↗</i></Link>
        </nav>
      </header>

      <section className="home-hero">
        <div className="hero-video-layer">
          {heroVideo ? <video className="hero-video" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85"><source src={heroVideo} /></video> : null}
          <div className="hero-video-shade" />
        </div>
        <div className="hero-emblem-watermark" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><i /> SRI LANKAN ESPORTS COMMUNITY</div>
          <div className="hero-title-wrap"><h1>PLAY BOLD.<br /><span>RISE TOGETHER.</span></h1></div>
          <p>More than a team. A home for players, creators and competitors who are ready to make every match count.</p>
          <div className="hero-actions"><Link className="button button-red" href="/register">JOIN THE COMMUNITY <span>↗</span></Link><a className="button button-ghost" href="#events">EXPLORE MNZ <span>↓</span></a></div>
          <div className="hero-foot"><span><b>01</b> COMPETE</span><span><b>02</b> CONNECT</span><span><b>03</b> LEVEL UP</span></div>
        </div>
        <aside className="game-loop" aria-label="MNZ TikTok posts showcase">
          <div className="game-loop-label"><span>INSIDE THE ARENA</span><i>LIVE THE GAME</i></div>
          <div className="game-loop-track">
            {[0, 1].map((setIndex) => (
              <div className="game-loop-set" key={setIndex} aria-hidden={setIndex === 1}>
                {gameScenes.map((scene) => (
                  <article className="game-scene" key={`${setIndex}-${scene.id}`}>
                    <iframe
                      src={`https://www.tiktok.com/player/v1/${scene.id}?controls=1&autoplay=1&loop=1&force_muted=1`}
                      title={`MNZ ESPORTS TikTok ${scene.type} post`}
                      loading="eager"
                      allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                      allowFullScreen
                    />
                    <div className="game-scene-shade" />
                    <span>{scene.game}</span>
                    <strong>{scene.title}</strong>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </aside>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <UpcomingEvents />
      <SiteShowcase />
      <section className="join-banner"><div><div className="eyebrow"><i /> YOUR NEXT CHAPTER</div><h2>YOUR GAME.<br /><span>YOUR COMMUNITY.</span></h2></div><Link className="button button-red" href="/register">JOIN THE COMMUNITY <span>↗</span></Link></section>
      <footer className="site-footer"><Brand /><span>© {new Date().getFullYear()} MNZ ESPORTS. ALL RIGHTS RESERVED.</span><span className="footer-motto"><i /> BUILT FOR THE PLAYERS</span></footer>
    </main>
  );
}
