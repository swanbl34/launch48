import './faq.css';

/* ── FAQ : accordéon accessible ──────────────────────────────────────────── */
export const setupFaq = () => {
  const questions = Array.from(document.querySelectorAll('.faq__q'));
  if (!questions.length) return;

  const setState = (button, open) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('aria-expanded', String(open));
    button.closest('.faq__item')?.classList.toggle('is-open', open);
    if (panel) panel.hidden = !open;
  };

  questions.forEach((button) => {
    button.addEventListener('click', () => {
      const open = button.getAttribute('aria-expanded') === 'true';
      questions.forEach((other) => setState(other, false));
      setState(button, !open);
    });
  });
};
