/* ── SPORT SCROLLYTELLING: sticky photo backdrop ── */
const sportSteps = document.querySelectorAll('.sport-step');
const storyImgs  = document.querySelectorAll('.story-img');

function applyStep(el) {
  const img = el.dataset.img;
  storyImgs.forEach(i => i.classList.toggle('active', i.classList.contains(`story-img-${img}`)));
}

/* Guard against scroll firing during nav anchor jumps */
let navJumping = false;
document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', () => {
    navJumping = true;
    setTimeout(() => { navJumping = false; }, 1000);
  });
});

let activeStep = null;

function updateActiveStep() {
  if (navJumping) return;
  const vh = window.innerHeight;
  let best     = null;
  let bestRatio = -Infinity;

  sportSteps.forEach(step => {
    const rect    = step.getBoundingClientRect();
    const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
    const ratio   = visible / rect.height;
    if (ratio > bestRatio) { bestRatio = ratio; best = step; }
  });

  if (best && best !== activeStep) {
    sportSteps.forEach(s => s.classList.remove('active'));
    best.classList.add('active');
    applyStep(best);
    activeStep = best;
  }
}

window.addEventListener('scroll', updateActiveStep, { passive: true });
updateActiveStep();
