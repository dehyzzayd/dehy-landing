const fs=require('fs'); const L=JSON.parse(fs.readFileSync('lockup.json','utf8'));
const cap=24, wordH=(cap*L.capRatio).toFixed(2);
const spark=`<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path d="M6 0v4.6M6 7.4V12M0 6h4.6M7.4 6H12" stroke="currentColor" stroke-width="1.5"/></svg>`;
const html=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Dehy · Agentic AI for finance</title>
<meta name="description" content="Agentic AI for finance. Coming soon.">
<meta property="og:title" content="Dehy · Agentic AI for finance">
<meta property="og:description" content="Coming soon.">
<meta property="og:image" content="https://dehy.io/hero-figure.jpg">
<meta name="theme-color" content="#000000">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500&display=swap" rel="stylesheet">
<style>
  :root { --ink: #f5f5f5; --muted: #868686; --dim: #5b5b5b; --accent-btn: #465bff; }
  * { box-sizing: border-box; }
  html, body { margin: 0; background: #000; color: var(--ink); font-family: Inter, 'Helvetica Neue', Arial, sans-serif; font-size: 16px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
  a { color: inherit; text-decoration: none; }

  .nav { position: absolute; inset: 0 0 auto; z-index: 3; display: flex; align-items: center; height: 64px; padding-inline: 16px; }
  .brand { display: inline-flex; align-items: flex-start; gap: 11px; color: #fff; }
  .brand svg { display: block; }
  .word { height: ${wordH}px; width: auto; }
  .pill { margin-left: auto; display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 14px; border-radius: 999px; background: rgba(28,28,30,.62); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); color: #f2f2f2; font-size: 15px; line-height: 1; white-space: nowrap; transition: background-color 160ms ease; }
  

  .hero { position: relative; height: 100svh; min-height: 560px; overflow: hidden; background: #000; }
  .hero img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
  .shade { position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(to bottom, rgba(0,0,0,.35) 0%, transparent 16%, transparent 52%, rgba(0,0,0,.55) 84%, rgba(0,0,0,.7) 100%); }
  .copy { position: absolute; left: 0; right: 0; bottom: 28px; z-index: 1; padding-inline: 18px; }
  h1 { margin: 0; max-width: 1240px; font-weight: 500; font-size: clamp(34px, 3.55vw, 56px); line-height: 1.04; letter-spacing: -.035em; color: #fff; }
  .mute { color: rgba(255,255,255,.5); }
  .ctaRow { display: inline-flex; align-items: center; margin-left: 22px; vertical-align: .22em; letter-spacing: 0; }
  .cta { display: inline-flex; align-items: center; gap: 7px; height: 38px; padding: 0 15px; border-radius: 999px; background: var(--accent-btn); color: #fff; font-size: 15px; font-weight: 500; line-height: 1; white-space: nowrap; }
  .pill, .cta { cursor: default; user-select: none; }


  .stage { position: absolute; z-index: 1; top: 96px; bottom: 190px; left: clamp(16px, 5.5vw, 96px); right: clamp(16px, 3vw, 48px);
    display: grid; grid-template-columns: minmax(0, 1fr) clamp(320px, 25vw, 420px); gap: clamp(32px, 4vw, 72px); align-items: center; }
  .player { position: relative; width: 100%; max-height: 100%; aspect-ratio: 16 / 9; justify-self: start; border-radius: 6px; overflow: hidden;
    background: rgba(8,8,9,.42); -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); box-shadow: inset 0 0 0 1px rgba(255,255,255,.12); display: grid; place-items: center; }
  .player .ph { width: 56px; height: 56px; color: rgba(255,255,255,.22); }
  .player video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; background: #000; pointer-events: none; }

  .wait { background: #fff; color: #0a0a0a; border-radius: 6px; padding: clamp(22px, 2vw, 32px); }
  .wait h2 { margin: 0; font-weight: 500; font-size: 26px; line-height: 1.1; letter-spacing: -.03em; }
  .wait p { margin: 8px 0 22px; color: #6b6b6b; font-size: 14.5px; line-height: 1.45; }
  .wait label { display: block; margin: 0 0 12px; }
  .wait label span { display: block; margin-bottom: 6px; font-size: 13px; color: #3a3a3a; }
  .wait input, .wait select { width: 100%; height: 42px; padding: 0 12px; border: 1px solid #dcdcdc; border-radius: 4px; background: #fff; color: #0a0a0a; font: inherit; font-size: 15px; outline: none; transition: border-color .15s; appearance: none; }
  .wait select { background-image: linear-gradient(45deg, transparent 50%, #777 50%), linear-gradient(135deg, #777 50%, transparent 50%); background-position: calc(100% - 17px) 18px, calc(100% - 12px) 18px; background-size: 5px 5px; background-repeat: no-repeat; }
  .wait input:focus, .wait select:focus { border-color: #0a0a0a; }
  .wait button { width: 100%; height: 44px; margin-top: 8px; border: 0; border-radius: 4px; background: #0a0a0a; color: #fff; font: inherit; font-size: 15px; font-weight: 500; cursor: pointer; }
  .wait button:hover { background: #262626; }
  .wait .done { display: none; }
  .wait.sent form { display: none; } .wait.sent .done { display: block; }
  .wait .done p { margin-bottom: 0; }
  .film { padding: clamp(64px, 9vw, 128px) clamp(16px, 4.72vw, 68px) 0; }
  .film h2 { margin: 0 0 clamp(28px, 3vw, 44px); max-width: 22ch; font-weight: 500; font-size: clamp(28px, 3.1vw, 45px); line-height: 1.06; letter-spacing: -.03em; }
  .film h2 span { color: var(--muted); }
  .film video { display: block; width: 100%; height: auto; border-radius: 6px; background: #0b0b0b; }

  footer { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; padding: 56px clamp(16px, 4.72vw, 68px) 48px; color: var(--dim); font-size: 14px; }
  footer a:hover { color: #fff; }

  @media (max-width: 760px) {
    h1 { font-size: 29px; line-height: 1.08; }
    .ctaRow { display: flex; margin: 18px 0 0; }
    .pill { font-size: 14px; }
  }
  @media (max-width: 980px) {
    .hero { height: auto; min-height: 0; padding: 88px 16px 32px; display: flex; flex-direction: column; gap: 28px; }
    .stage { position: relative; inset: auto; display: flex; flex-direction: column; gap: 20px; padding: 0; }
    .player { order: 1; } .wait { order: 2; width: 100%; }
    .copy { position: relative; bottom: auto; padding: 0; order: -1; }
    .hero > .copy { order: 0; }
  }
</style>
</head>
<body>
<header class="nav">
  <a class="brand" href="/" aria-label="Dehy">${L.step.replace('class="mark"','width="24" height="24"')}${L.word}</a>
  <span class="pill">Coming soon</span>
</header>
<main>
  <section class="hero">
    <picture>
      <source srcset="hero-figure.webp" type="image/webp">
      <img src="hero-figure.jpg" alt="An analyst in silhouette against a dusk window" fetchpriority="high">
    </picture>
    <div class="shade"></div>
    <div class="stage">
      <div class="player" id="film"><video src="crest-film.mp4" poster="crest-film.jpg" autoplay muted loop playsinline preload="auto" disablepictureinpicture disableremoteplayback aria-label="Crest, two-minute product film"></video></div>
      <div class="wait" id="wait">
        <form>
          <h2>Join the waitlist</h2>
          <p>Crest is opening to a small group of funds and analysts first.</p>
          <label><span>Name</span><input name="name" autocomplete="name" required></label>
          <label><span>Work email</span><input name="email" type="email" autocomplete="email" required></label>
          <label><span>Firm</span><input name="firm" autocomplete="organization"></label>
          <label><span>Role</span><select name="role"><option>Portfolio manager</option><option>Analyst</option><option>Research</option><option>Other</option></select></label>
          <button type="submit">Join the waitlist</button>
        </form>
        <div class="done"><h2>You're on the list.</h2><p>We'll write to you when your access is ready.</p></div>
      </div>
    </div>
    <div class="copy">
      <h1>Agentic AI for finance</h1>
    </div>
  </section>
</main>
<footer><span>© 2026 Dehy</span><a href="mailto:hello@dehy.io">hello@dehy.io</a></footer>
<script src="waitlist.js"></script>
</body>
</html>
`;
fs.writeFileSync('index.html',html);
fs.writeFileSync('favicon.svg',L.step.replace('class="mark"','xmlns="http://www.w3.org/2000/svg"').replace('currentColor','#000'));
