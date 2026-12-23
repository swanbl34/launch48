/* Gabarits de la page /tarifs/ : fonctions pures, appelées au build et en dev
   par vite-plugin-projects.js. Les contenus et les prix sont dans offers.js. */
import { FORMULAS, OPTION_GROUPS, euros } from './offers.js';
import { PROJECTS } from './projects.js';
import { joinPhrase } from './projects-render.js';

const CHECK =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>';
const PLUS =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" /></svg>';

export const renderPricingTitle = () =>
  `Un site pour${joinPhrase(
    OPTION_GROUPS.map((g) => ({ href: `#${g.id}`, text: g.name.toLowerCase(), colors: g.colors })),
    { last: ' ou ' },
  )} Dès\u00a0${euros(Math.min(...FORMULAS.map((f) => f.price)))}.`;

const shopPhone = `
    <img class="formula__phone" src="/images/shopify-iphone.webp" alt="" width="720" height="1486" loading="lazy" decoding="async" />`;

const formula = (f) => `
  <label class="formula${f.shop ? ' formula--shop' : ''}" id="formule-${f.id}" style="--f-bg:${f.colors.bg};--f-fg:${f.colors.fg}">
    <input type="radio" name="forfait" value="${f.id}" data-name="${f.short ?? f.name}" data-price="${f.price}"${f.extra ? ` data-extra="${f.extra}"` : ''}${f.featured ? ' checked' : ''} />
    <span class="formula__head">
      <span class="formula__name">${f.name}</span>
      <span class="formula__state" aria-hidden="true">${CHECK}</span>
    </span>
    <span class="formula__cost">
      <span class="formula__from">à partir de${f.extra ? `, ${f.extra} en plus` : ''}</span>
      <span class="formula__price">${euros(f.price)}</span>
    </span>
    <span class="formula__more">
      <span class="formula__pitch">${f.pitch}</span>
      ${f.points.map((point) => `<span class="formula__point">${point}</span>`).join('')}
    </span>${f.shop ? shopPhone : ''}
  </label>`;

export const renderFormulas = () => `
  <div class="formulas">${FORMULAS.filter((f) => !f.shop).map(formula).join('')}
  </div>${FORMULAS.filter((f) => f.shop).map(formula).join('')}`;

/* Tant qu'aucune option n'a de prix, la page le dit une fois dans son
   introduction. Dès qu'une seule en a un, chaque ligne affiche le sien. */
const somePriced = OPTION_GROUPS.some((g) => g.options.some((o) => o.price !== null));
const priceTag = ({ price }) =>
  somePriced ? `<span class="opt__price">${price === null ? 'Sur devis' : `+ ${euros(price)}`}</span>` : '';

const seenAt = (slug) => {
  if (!slug) return '';
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) throw new Error(`Option reliée à un projet inconnu : ${slug}`);
  return `<a class="opt__seen" href="/projets/#${slug}">Vu chez ${project.name}</a>`;
};

const formulaLink = (id) => {
  if (!id) return '';
  const target = FORMULAS.find((f) => f.id === id);
  if (!target) throw new Error(`Groupe relié à une formule inconnue : ${id}`);
  return `<p class="ogroup__formula">Des produits à vendre&nbsp;? <a href="#formule-${id}">${target.name}, dès ${euros(target.price)}</a></p>`;
};

const phone = (slug) => `
  <div class="screen screen--phone" aria-hidden="true">
    <div class="screen__view"><img src="/projets/${slug}-mobile.webp" alt="" width="520" height="2533" loading="lazy" decoding="async" /></div>
  </div>`;

export const renderOptions = () =>
  OPTION_GROUPS.map(
    (g) => `
  <fieldset id="${g.id}" class="ogroup${g.visual ? ' ogroup--visual' : ''}" style="--o-bg:${g.colors.bg};--o-fg:${g.colors.fg}" data-reveal>
    <legend>${g.name}</legend>
    <p class="ogroup__line">${g.line}</p>
    ${formulaLink(g.formula)}
    <ul>
      ${g.options
        .map(
          (o) => `<li class="opt">
        <label>
          <input type="checkbox" name="options" value="${o.id}"${o.price === null ? '' : ` data-price="${o.price}"`} />
          <span class="opt__name">${o.name}</span>
          <span class="opt__text">${o.text}</span>
          ${priceTag(o)}
          <span class="opt__state" aria-hidden="true">${PLUS}</span>
        </label>
        ${seenAt(o.seen)}
      </li>`,
        )
        .join('')}
    </ul>
    ${g.visual ? phone(g.visual) : ''}
  </fieldset>`,
  ).join('');
