import Link from "next/link";

const gameScenes = [
  { title: "COMPETITIVE ARENA", game: "ESPORTS", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85" },
  { title: "THE NEXT MATCH", game: "GAMING", image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=900&q=85" },
  { title: "BUILT TO COMPETE", game: "COMMUNITY", image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?auto=format&fit=crop&w=900&q=85" },
  { title: "PLAY AS ONE", game: "TEAMWORK", image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=900&q=85" },
];

function Brand() {
  return <Link className="brand" href="/" aria-label="MNZ ESPORTS home"><span className="brand-mark"><b>M</b></span><span className="brand-name">MNZ <strong>ESPORTS</strong></span></Link>;
}

export default function Home() {
  const heroVideo = process.env.NEXT_PUBLIC_HERO_VIDEO_URL;
  return (
    <main className="home-shell">
      <header className="site-header">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#events">EVENTS</a><a href="#players">PLAYERS</a><a href="#crew">CREW</a><a href="#collabs">COLLABORATIONS</a>
        </nav>
        <div className="header-actions"><Link className="nav-admin" href="/admin">OWNER LOGIN</Link><Link className="button button-red button-small" href="/register">MEMBER REGISTRATION <span>↗</span></Link></div>
      </header>

      <section className="home-hero">
        <div className="hero-video-layer">
          {heroVideo ? <video className="hero-video" autoPlay muted loop playsInline poster={gameScenes[0].image}><source src={heroVideo} /></video> : null}
          <div className="hero-video-shade" />
        </div>
        <div className="hero-content">
          <div className="eyebrow"><i /> SRI LANKAN ESPORTS COMMUNITY</div>
          <h1>PLAY BOLD.<br /><span>RISE TOGETHER.</span></h1>
          <p>More than a team. A home for players, creators and competitors who are ready to make every match count.</p>
          <div className="hero-actions"><Link className="button button-red" href="/register">JOIN THE COMMUNITY <span>↗</span></Link><a className="button button-ghost" href="#events">EXPLORE MNZ <span>↓</span></a></div>
          <div className="hero-foot"><span><b>01</b> COMPETE</span><span><b>02</b> CONNECT</span><span><b>03</b> LEVEL UP</span></div>
        </div>
        <aside className="game-loop" aria-label="Gaming image showcase">
          <div className="game-loop-label"><span>INSIDE THE ARENA</span><i>LIVE THE GAME</i></div>
          <div className="game-loop-track">{[...gameScenes, ...gameScenes].map((scene, index) => <article className="game-scene" key={index} style={{ backgroundImage: "linear-gradient(0deg,rgba(5,5,7,.9),transparent 72%),url(" + scene.image + ")" }}><span>{scene.game}</span><strong>{scene.title}</strong></article>)}</div>
        </aside>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="content-section events-section" id="events">
        <div className="section-heading"><div><div className="eyebrow"><i /> WHAT'S NEXT</div><h2>UPCOMING <span>EVENTS.</span></h2></div><p>Every match is a chance to make a moment. Stay close for the next MNZ community event.</p></div>
        <div className="event-feature"><div className="event-number">01</div><div className="event-copy"><span className="red-label">EVENT UPDATES</span><h3>THE NEXT BATTLE<br />STARTS HERE.</h3><p>Upcoming tournaments, community nights and special challenges will be announced here. Follow MNZ ESPORTS for updates.</p></div><div className="event-status"><span className="status-pulse" /> ANNOUNCEMENTS COMING SOON</div><div className="event-graphic">MNZ<span>.</span></div></div>
      </section>

      <section className="content-section roster-section" id="players">
        <div className="section-heading"><div><div className="eyebrow"><i /> THE ONES TO WATCH</div><h2>TOP <span>PLAYERS.</span></h2></div><p>Meet the players representing the MNZ spirit. Official player profiles and achievements will appear here.</p></div>
        <div className="roster-grid">
          {["01","02","03"].map((number) => <article className="roster-card" key={number}><div className="roster-art"><div className="roster-logo">M<span>NZ</span></div><span className="roster-number">{number}</span><span className="roster-tag">PLAYER PROFILE</span></div><div className="roster-info"><div><span className="red-label">MNZ ESPORTS</span><h3>PLAYER SPOTLIGHT</h3></div><span className="profile-soon">COMING SOON</span></div></article>)}
        </div>
      </section>

      <section className="content-section crew-section" id="crew">
        <div className="crew-panel"><div className="crew-copy"><div className="eyebrow"><i /> BEHIND THE PLAYERS</div><h2>ONE CREW.<br /><span>ONE PURPOSE.</span></h2><p>From competitive players to the people building the community, our crew makes MNZ ESPORTS what it is. Meet the team and discover their roles as the roster grows.</p><Link className="text-link" href="/register">BECOME PART OF THE CREW <span>↗</span></Link></div><div className="crew-emblem"><div className="crew-emblem-inner">M<span>NZ</span><small>ESPORTS COMMUNITY</small></div></div></div>
      </section>

      <section className="content-section collab-section" id="collabs">
        <div className="section-heading"><div><div className="eyebrow"><i /> STRONGER TOGETHER</div><h2>OUR <span>COLLABORATIONS.</span></h2></div><p>We believe great things happen when communities connect. Discover our partners and collaboration stories here.</p></div>
        <div className="collab-panel"><div className="collab-symbol">MNZ <b>×</b> YOU</div><div><span className="red-label">PARTNERSHIPS & COMMUNITY</span><h3>LET'S BUILD<br />SOMETHING BIG.</h3><p>Collaboration features and partner introductions will be announced as partnerships are confirmed.</p></div><a className="button button-ghost" href="mailto:collaborations@mnzesports.com">COLLABORATE WITH US <span>↗</span></a></div>
      </section>

      <section className="join-banner"><div><div className="eyebrow"><i /> YOUR NEXT CHAPTER</div><h2>YOUR GAME.<br /><span>YOUR COMMUNITY.</span></h2></div><Link className="button button-red" href="/register">MEMBER REGISTRATION <span>↗</span></Link></section>
      <footer className="site-footer"><Brand /><span>© {new Date().getFullYear()} MNZ ESPORTS. ALL RIGHTS RESERVED.</span><span className="footer-motto"><i /> BUILT FOR THE PLAYERS</span><Link href="/admin">OWNER ACCESS</Link></footer>
    </main>
  );
}
