import './shell.css';
import './projets.css';
import { initShell, reduceMotion } from './shell.js';
import { initConsent } from './consent.js';

/* Bannière de consentement : aucune requête vers Google avant un accord. */
initConsent();

/* ── Panneaux empilés ────────────────────────────────────────────────────
   Chaque panneau est collant (CSS). Quand le suivant monte par-dessus, on
   écrit --cover de 0 à 1 sur celui qui se fait recouvrir : il recule.      */
const setupStack = () => {
  const panels = Array.from(document.querySelectorAll('.panel'));
  const stacked = window.matchMedia('(min-width: 900px) and (min-height: 620px)');
  if (!panels.length) return;

  let ticking = false;
  const update = () => {
    ticking = false;
    const active = stacked.matches && !reduceMotion.matches;
    // Toutes les lectures d'abord, les écritures ensuite.
    const tops = panels.map((panel) => panel.getBoundingClientRect().top);
    panels.forEach((panel, index) => {
      const next = tops[index + 1];
      const cover =
        active && next !== undefined ? Math.min(1, Math.max(0, 1 - next / window.innerHeight)) : 0;
      panel.style.setProperty('--cover', cover.toFixed(3));
    });
  };
  const request = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request, { passive: true });

  /* Au clavier, un lien peut prendre le focus sous un panneau qui le recouvre :
     le navigateur le croit visible. On ramène alors son panneau à l'écran. */
  panels.forEach((panel, index) => {
    panel.addEventListener('focusin', () => {
      const next = panels[index + 1];
      if (stacked.matches && next && next.getBoundingClientRect().top < window.innerHeight * 0.9) {
        // Une image plus tard : le navigateur fait d'abord son propre défilement
        // vers l'élément focalisé, qui annulerait le nôtre.
        window.requestAnimationFrame(() => panel.previousElementSibling.scrollIntoView({ behavior: 'instant' }));
      }
    });
  });
};

initShell();
setupStack();
document.documentElement.dataset.pageReady = '1';
