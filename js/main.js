/* ── NAV: solid background on scroll ───────────── */
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });

/* ── BURGER MENU ────────────────────────────────── */
const burger   = document.getElementById('nav-burger');
const navLinks = document.querySelector('.nav-links');
// labels come from the markup so each language version sets its own
const burgerLabel      = burger.getAttribute('aria-label');
const burgerLabelClose = burger.dataset.labelClose;
function setMenuOpen(open) {
  navLinks.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? burgerLabelClose : burgerLabel);
}
burger.addEventListener('click', () => {
  setMenuOpen(!navLinks.classList.contains('open'));
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => setMenuOpen(false))
);

/* ── SCROLL REVEAL ──────────────────────────────── */
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal')
  .forEach(el => revealObs.observe(el));

/* ── CTA BOAT SPEED: proportional to viewport width ── */
const _boat = document.querySelector('.cta-boat-1');
const _ball = document.querySelector('.cta-ball');

function updateBoatSpeed() {
  const s = window.innerWidth / 1920;   // scale factor (1920px = reference)

  if (_boat) _boat.style.animationDuration = `${20 * s}s`;
  // sail duration scales with the boat; throw-catch cycle stays fixed (paddling rhythm)
  if (_ball) _ball.style.animationDuration = `${20 * s}s, 3.9s`;
}

updateBoatSpeed();
window.addEventListener('resize', updateBoatSpeed, { passive: true });
