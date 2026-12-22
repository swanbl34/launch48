# Launch48

Site vitrine de Launch48 : pages statiques, Vite et JavaScript sans framework.
React et three ne servent qu'au dégradé animé du hero, chargé après coup et sur
grand écran seulement (`src/bg-gradient.js`).

## Lancer le projet

```bash
npm i
npm run dev
```

Build de production :

```bash
npm run build
npm run preview
```

## Où modifier quoi

| Quoi | Où |
| --- | --- |
| Textes et sections de l'accueil | `index.html` |
| Questions fréquentes de l'accueil | `index.html`, à deux endroits : la section `#faq` et le bloc `ld+json` du `<head>` |
| Projets clients | `src/projects.js` |
| Formules, prix, options | `src/offers.js` |
| Menu et pied de page | `src/shell-markup.js` (le pied de page de l'accueil est dans `index.html`) |
| Couleurs, titres, boutons | `src/shell.css` |
| Feuilles de style d'une page, et leur ordre | `src/pages/<page>.css` |
| Articles | `blog/<article>/index.html`, plus sa carte dans `blog/index.html` |
| Redirections et en-têtes | `vercel.json` |

Les repères `<!-- gabarit:… -->` dans les pages sont remplacés par du HTML au
moment du build (`vite-plugin-projects.js`).

Ajouter une page : créer `<page>/index.html` et `src/pages/<page>.css`, la déclarer dans `vite.config.js`
et dans `public/sitemap.xml`.

L'adresse officielle est `https://www.launch48.fr` : sans `www`, Vercel redirige.
Les balises canonical, les images de partage et le plan du site doivent donc
toujours porter le `www`.

## Projets clients

Le bento de l'accueil, la page `/projets/` et la colonne « Projets » du pied de
page viennent d'un seul fichier : `src/projects.js`. Son en-tête explique
comment ajouter un client (quatre captures et une entrée).

## Tarifs et options

La page `/tarifs/`, le panneau « Tarifs » de la barre et les options reprises
dans `/devis/` viennent de `src/offers.js`. Son en-tête explique comment donner
un prix à une option.

## Couleurs et titres

Le style commun est dans `src/shell.css` :

- `tone-sun`, `tone-violet`, `tone-coral`, `tone-mint`, `tone-cyan`, `tone-royal`, `tone-sky`, `tone-leaf`, `tone-paper`, `tone-ink` : une couleur de fond et l'encre qui va avec ;
- `tint` + une couleur : transforme un bloc en tuile pleine ;
- `phrase` sur un titre, `phrase__keep` > `phrase__tag` + une couleur autour des mots à mettre en étiquette. Ne pas ajouter `data-reveal-words` sur ces titres : l'effet coupe les étiquettes.

`public/404.html` n'utilise pas cette feuille : elle a sa propre copie des étiquettes.

## Déploiement Vercel

1. Push le dossier sur GitHub.
2. Import du repo dans Vercel.
3. Framework preset: **Vite**.
4. Commandes par défaut :
   - Build: `npm run build`
   - Output: `dist`
5. Déployer.

### En-têtes de sécurité (`vercel.json`)

`vercel.json` ne doit contenir que des clés connues de Vercel : une clé de
commentaire comme `"//"` fait échouer la validation et bloque tout déploiement.
Les explications vivent donc ici.

> Headers de sécurité du site vitrine. Volontairement pas de cleanUrls ni de
> trailingSlash : les pages légales vivent en /xxx.html et le reste en /xxx/,
> activer l'un ou l'autre ferait basculer toutes les URLs en 308 et
> désaccorderait les balises canonical.
>
> La CSP autorise exactement ce que le site utilise, rien de plus :
>   script-src  'unsafe-inline' est nécessaire (amorce gtag, ld+json, classe
>               .js dans le <head>) — un nonce est impossible en statique.
>   frame-src   calendar.google.com pour le widget de réservation.
>   form-action formspree.io, endpoint des trois formulaires.
>   font-src    'self' seulement : les polices sont auto-hébergées.
> Si tu ajoutes un outil tiers, il faut l'ajouter ici sinon il sera bloqué.
> Les mêmes en-têtes sont rejoués par vite.config.js en dev, pour ne pas
> découvrir un blocage seulement en production.

## Accessibilité & perf

- Focus visibles clavier
- Respect `prefers-reduced-motion`
- Animations GPU-friendly
- Sans backend, prêt pour Lighthouse 90+ si médias légers
