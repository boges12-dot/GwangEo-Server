const toggle = document.querySelector('.menu-toggle');
if (toggle) toggle.addEventListener('click', () => document.body.classList.toggle('menu-open'));

// One expanded item per page; keep direct links to item details working.
const cards = Array.from(document.querySelectorAll('.item-info-card, .set-item-card, .class-item-card'));
const details = Array.from(document.querySelectorAll('details.boss-drop-details, details.skill-acc'));
function setCard(card, open) {
  card.classList.toggle('is-open', open);
  card.setAttribute('aria-expanded', String(open));
}
function closeOthers(current) {
  cards.forEach(card => { if (card !== current) setCard(card, false); });
  details.forEach(detail => { if (detail !== current) detail.open = false; });
}
cards.forEach(card => {
  card.setAttribute('tabindex', '0');
  card.setAttribute('role', 'button');
  setCard(card, false);
  function activate() {
    const open = !card.classList.contains('is-open');
    if (open) closeOthers(card);
    setCard(card, open);
  }
  card.addEventListener('click', event => {
    if (event.target.closest('a, button, input, select, textarea')) return;
    activate();
  });
  card.addEventListener('keydown', event => {
    if (event.target !== card || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault(); activate();
  });
});
details.forEach(detail => {
  detail.addEventListener('toggle', () => { if (detail.open) closeOthers(detail); });
  const summary = detail.querySelector('summary');
  if (summary) summary.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && link.getAttribute('href') === '#' + detail.id) {
      event.preventDefault();
      const open = !detail.open;
      if (open) closeOthers(detail);
      detail.open = open;
    } else if (!detail.open) closeOthers(detail);
  });
});
function openHash() {
  if (!location.hash) return;
  let id; try { id = decodeURIComponent(location.hash.slice(1)); } catch (_) { return; }
  const target = document.getElementById(id);
  if (!target) return;
  const card = target.closest('.item-info-card, .set-item-card, .class-item-card');
  const detail = target.closest('details.boss-drop-details, details.skill-acc');
  if (card) { closeOthers(card); setCard(card, true); }
  else if (detail) { closeOthers(detail); detail.open = true; }
  else return;
  requestAnimationFrame(() => target.scrollIntoView({block: 'start'}));
}
window.addEventListener('hashchange', openHash);
openHash();
