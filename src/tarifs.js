import './pages/tarifs.css';
import { initShell } from './shell.js';
import { initConsent } from './consent.js';
import { setupFaq } from './faq.js';
import { euros } from './offers.js';

/* Bannière de consentement : aucune requête vers Google avant un accord. */
initConsent();

/* ── Composer son site ───────────────────────────────────────────────────
   Formule + options cochées → récapitulatif en bas d'écran. L'envoi vers
   /devis/ est celui du formulaire lui-même, en GET.                         */
const setupBuilder = () => {
  const form = document.querySelector('.builder');
  if (!form) return;
  const what = form.querySelector('[data-sum-what]');
  const price = form.querySelector('[data-sum-price]');

  // ?forfait= : arrivée depuis une tuile du menu. On vérifie que la valeur existe.
  const wanted = new URLSearchParams(window.location.search).get('forfait');
  const target = Array.from(form.elements.forfait).find((input) => input.value === wanted);
  if (target) target.checked = true;

  const update = () => {
    const formula = form.querySelector('[name="forfait"]:checked');
    const options = Array.from(form.querySelectorAll('[name="options"]:checked'));
    const priced = options.filter((input) => input.dataset.price);
    const quoted = options.length - priced.length;
    const total = [formula, ...priced].reduce((sum, input) => sum + Number(input.dataset.price), 0);

    what.textContent = options.length
      ? `${formula.dataset.name} + ${options.length} option${options.length > 1 ? 's' : ''}`
      : formula.dataset.name;
    const extra = formula.dataset.extra ? ` + ${formula.dataset.extra}` : '';
    price.textContent = `dès ${euros(total)}${extra}${quoted ? ', options sur devis' : ''}`;
  };

  form.addEventListener('change', update);
  // Au retour depuis le devis, le navigateur recoche les cases après coup.
  window.addEventListener('pageshow', update);
  update();

  /* Tant que l'introduction est à l'écran, le récapitulatif masquerait le nom
     des formules : il attend qu'on soit descendu. */
  const lead = document.querySelector('.phero .lead');
  const bar = form.querySelector('.sum');
  if (lead && 'IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => bar.classList.toggle('is-early', entry.isIntersecting)).observe(lead);
  }
};

initShell();
setupBuilder();
setupFaq();
document.documentElement.dataset.pageReady = 'true';
