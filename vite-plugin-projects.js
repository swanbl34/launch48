/**
 * Plugin Vite — gabarits partagés
 *
 * Remplace les repères `<!-- gabarit:… -->` par du HTML rendu depuis
 * src/projects.js (projets), src/offers.js (tarifs) et src/shell-markup.js (barre
 * et pied de page), en dev comme au build. Le contenu est donc dans le document
 * servi (lisible sans JavaScript, indexable) sans être dupliqué à la main.
 */
import { renderProjectLinks, renderShellHeader, renderShellFooter } from './src/shell-markup.js';
import {
  renderBento,
  renderProjectJsonLd,
  renderProjectPanels,
  renderProjectTitle,
} from './src/projects-render.js';
import { renderFormulas, renderOptions, renderPricingTitle } from './src/offers-render.js';

const SLOTS = {
  bento: renderBento,
  titreprojets: renderProjectTitle,
  titretarifs: renderPricingTitle,
  panneaux: renderProjectPanels,
  jsonld: renderProjectJsonLd,
  formules: renderFormulas,
  options: renderOptions,
  liens: renderProjectLinks,
  header: renderShellHeader,
  footer: renderShellFooter,
};

export default function projectsPlugin() {
  return {
    name: 'launch48-projects',
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace(/<!-- gabarit:([a-z]+) -->/g, (marker, slot) => {
          if (!SLOTS[slot]) throw new Error(`Repère de gabarit inconnu : ${marker}`);
          return SLOTS[slot]();
        }),
    },
  };
}
