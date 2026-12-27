/* Waitlist: posts to WAITLIST_URL once the endpoint exists; until then it opens a pre-filled email. */
const WAITLIST_URL = '';
const box = document.getElementById('wait'), form = box.querySelector('form');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (WAITLIST_URL) {
    try { const r = await fetch(WAITLIST_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) }); if (!r.ok) throw 0; box.classList.add('sent'); return; } catch (_) {}
  }
  const body = `Name: ${d.name}\nEmail: ${d.email}\nFirm: ${d.firm}\nRole: ${d.role}`;
  location.href = `mailto:access@dehy.io?subject=${encodeURIComponent('Waitlist: ' + d.name)}&body=${encodeURIComponent(body)}`;
  box.classList.add('sent');
});

/* The film: start it ourselves (some browsers skip the autoplay attribute) and keep it running. */
const film = document.querySelector('.player video');
if (film) {
  film.muted = true;
  const play = () => { const p = film.play(); if (p && p.catch) p.catch(() => {}); };
  if (film.readyState >= 2) play(); else film.addEventListener('loadeddata', play, { once: true });
  film.addEventListener('pause', () => { if (!document.hidden) setTimeout(play, 300); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
  ['pointerdown', 'touchstart', 'scroll', 'keydown'].forEach((ev) => window.addEventListener(ev, play, { once: true, passive: true }));
}
