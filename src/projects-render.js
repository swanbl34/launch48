/* Gabarits des projets : fonctions pures, appelées au build et en dev par
   vite-plugin-projects.js. Aucun rendu côté navigateur. */
import { PROJECTS } from './projects.js';

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ARROW =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M7 17 17 7M8.5 7H17v8.5" /></svg>';

const palette = ({ colors }) => `--p-bg:${colors.bg};--p-fg:${colors.fg}`;
const host = (url) => new URL(url).hostname.replace(/^www\./, '');

/* Les captures illustrent un lien dont le texte dit déjà tout : alt vide. */
const browser = (project, sizes) => `
  <div class="screen screen--browser">
    <div class="screen__bar"><i></i><i></i><i></i><span>${esc(host(project.url))}</span></div>
    <div class="screen__view">
      <img src="/projets/${project.slug}-800.webp" srcset="/projets/${project.slug}-800.webp 800w, /projets/${project.slug}-1440.webp 1440w" sizes="${sizes}" alt="" width="1440" height="3300" loading="lazy" decoding="async" />
    </div>
  </div>`;

const phone = (project, modifier = '') => `
  <div class="screen screen--phone${modifier}">
    <div class="screen__view">
      <img src="/projets/${project.slug}-mobile.webp" alt="" width="520" height="2533" loading="lazy" decoding="async" />
    </div>
  </div>`;

const STAGES = {
  xl: (p) => browser(p, '(min-width: 1000px) 50vw, 85vw') + phone(p),
  wide: (p) => browser(p, '(min-width: 1000px) 32vw, 75vw'),
  tilt: (p) => browser(p, '(min-width: 1000px) 32vw, 75vw'),
  tall: (p) => phone(p),
  duo: (p) => phone(p) + phone(p, ' screen--offset'),
  half: (p) => browser(p, '(min-width: 1000px) 30vw, 85vw'),
};

const renderTile = (p) => `
  <li class="bento__item bento__item--${p.bento}" data-reveal>
    <a class="tile" href="${esc(p.url)}" target="_blank" rel="noopener" style="${palette(p)}">
      <div class="tile__text">
        <h3 class="tile__name">${esc(p.name)}</h3>
        <p class="tile__line">${esc(p.line)}<span class="sr-only"> (nouvel onglet)</span></p>
      </div>
      <span class="tile__go">${ARROW}</span>
      <div class="tile__stage" aria-hidden="true">${STAGES[p.bento](p)}</div>
    </a>
  </li>`;

export const renderBento = () => `
  <ul class="bento" data-stagger>
    ${PROJECTS.filter((p) => p.bento).map(renderTile).join('')}
    <li class="bento__item bento__item--cta" data-reveal>
      <a class="tile tile--cta" href="/devis/">
        <h3 class="tile__name">Le prochain,<br />c'est le vôtre.</h3>
        <span class="tile__go">${ARROW}</span>
      </a>
    </li>
  </ul>`;

/* ── Phrase-titre ────────────────────────────────────────────────────────
   Le titre d'une page est une phrase dont les mots clés sont des étiquettes de
   couleur, chacune menant à ce qu'elle annonce. Styles : .phrase (shell.css).
   Le « on » et la ponctuation restent collés à leur étiquette. */
export const phraseTag = ({ href, text, colors, image, before = '', after = '', index = 0 }) =>
  `<span class="phrase__keep">${before}<a class="phrase__tag" href="${href}" style="--g-bg:${colors.bg};--g-fg:${colors.fg};--n:${index}">${
    image ? `<img src="${image}" alt="" width="288" height="192" decoding="async" />` : ''
  }${esc(text)}</a>${after}</span>`;

/* « a, b et c » : ce qui suit chaque élément, puis le mot de liaison. */
export const joinPhrase = (tags, { before = '', last = ' et ', end = '.' } = {}) =>
  tags
    .map((tag, i) => {
      const lead = i === 0 ? ' ' : i === tags.length - 1 ? last : ' ';
      const after = i === tags.length - 1 ? end : i === tags.length - 2 ? '' : ',';
      return `${lead}${phraseTag({ ...tag, before, after, index: i })}`;
    })
    .join('');

export const renderProjectTitle = () =>
  `Sur les sites de nos clients,${joinPhrase(
    PROJECTS.filter((p) => p.action).map((p) => ({
      href: `#${p.slug}`,
      text: p.action,
      colors: p.colors,
      image: `/projets/${p.slug}-mini.webp`,
    })),
    { before: 'on\u00a0' },
  )}`;

export const renderProjectPanels = () =>
  PROJECTS.map(
    (p, i) => `
    <div class="stack__mark" id="${p.slug}"></div>
    <article class="panel${i % 2 ? ' panel--flip' : ''}" style="${palette(p)}" aria-labelledby="${p.slug}-name">
      <div class="panel__card">
        <div class="panel__text">
          <h2 class="panel__name" id="${p.slug}-name">${esc(p.name)}</h2>
          <p class="panel__pitch">${esc(p.pitch)}</p>
          <ul class="panel__features">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          ${
            p.soon
              ? '<p class="panel__soon">Bientôt en ligne</p>'
              : `<a class="panel__cta" href="${esc(p.url)}" target="_blank" rel="noopener">Voir le site<span class="sr-only"> ${esc(p.name)} (nouvel onglet)</span>${ARROW}</a>`
          }
        </div>
        <div class="panel__stage" aria-hidden="true">${browser(p, '(min-width: 900px) 62vw, 90vw')}${phone(p)}</div>
      </div>
    </article>`,
  ).join('');

export const renderProjectJsonLd = () =>
  `<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Projets Launch48',
    url: 'https://www.launch48.fr/projets/',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: PROJECTS.filter((p) => !p.soon).map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: p.url })),
    },
  })}</script>`;
