/* Waitlist: each sign-up is posted to WAITLIST_URL (a Formspree form), which stores it and emails it on.
   Until the address is set, a sign-up opens a pre-filled email instead. */
const WAITLIST_URL = 'https://formspree.io/f/xgayrgep';
const box = document.getElementById('wait'), form = box.querySelector('form'), btn = form.querySelector('button');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (WAITLIST_URL) {
    btn.disabled = true; btn.textContent = 'Joining…';
    try {
      const r = await fetch(WAITLIST_URL, { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify({ ...d, _subject: `Waitlist: ${d.name} (${d.firm || 'no firm'})` }) });
      if (!r.ok) throw new Error(String(r.status));
      box.classList.add('sent');
    } catch (_) { btn.disabled = false; btn.textContent = 'Try again'; }
    return;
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
