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
