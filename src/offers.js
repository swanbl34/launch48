/* ═══════════════════════════════════════════════════════════════════════════
   Formules et options — source de la page /tarifs/, du panneau « Tarifs » de la
   barre et des options reprises dans /devis/.

   AJOUTER UN PRIX À UNE OPTION
   Remplacer `price: null` par un nombre (en euros). La page affiche alors
   « + 150 € » au lieu de « Sur devis », et le total en bas d'écran l'ajoute.

   AJOUTER UNE OPTION
   Une ligne dans le bon groupe. `id` part dans l'adresse du devis : lettres
   minuscules et tirets. `seen` (facultatif) est le slug d'un client de
   projects.js chez qui l'option est visible en ligne.

   Les prix des formules sont aussi écrits dans index.html (bento et bloc
   Shopify de la home, données structurées), devis/index.html,
   partenaires/index.html et la description de tarifs/index.html : les changer
   partout.
   ═══════════════════════════════════════════════════════════════════════════ */

export const FORMULAS = [
  {
    id: 'one-page',
    name: 'One Page',
    price: 590,
    pitch: "L'essentiel de votre activité, en une page efficace.",
    points: ['Une page qui va droit au but', 'Un seul message, une seule action', 'Idéal pour se lancer ou annoncer un événement'],
    colors: { bg: '#2f55e8', fg: '#ffffff' },
  },
  {
    id: '3-pages',
    name: 'Site 3 pages',
    price: 990,
    pitch: 'Présenter. Convaincre. Convertir.',
    points: ['Accueil, prestations, contact', 'Un objectif par page', 'Idéal pour un cabinet, un artisan ou un commerce'],
    colors: { bg: '#46e4ff', fg: '#04121a' },
    featured: true,
  },
  {
    id: '5-pages',
    name: 'Site 5 pages+',
    price: 1290,
    pitch: "Une page par service. Plus d'espace pour convaincre.",
    points: ['Une page dédiée à chaque service', 'De la place pour vos preuves et vos photos', 'Idéal quand vous avez plusieurs métiers'],
    colors: { bg: '#63ffe0', fg: '#04211c' },
  },
  {
    // `shop` : la boutique a son propre bandeau, sous les formats vitrines.
    id: 'e-commerce',
    name: 'E-commerce × Shopify',
    short: 'E-commerce', // nom dans la barre du total, où la place manque
    price: 1990,
    extra: 'abonnement Shopify', // « … en plus » au-dessus du prix, « + … » dans le total
    pitch: 'Votre boutique en ligne. Prête à vendre.',
    points: ['Un design sur mesure, une boutique à votre nom', 'Paiement, TVA et livraisons gérés par Shopify', 'Vos produits, vous les ajoutez seul'],
    colors: { bg: '#5b2be0', fg: '#ffffff' },
    shop: true,
  },
];

/* `name` et `colors` servent aussi au titre de la page, `id` à y mener. */
export const OPTION_GROUPS = [
  {
    id: 'reserver',
    name: 'Réserver',
    line: 'Vos clients choisissent, vous recevez.',
    colors: { bg: '#ffb71f', fg: '#06222f' },
    visual: 'mowata', // capture de téléphone affichée dans la tuile
    options: [
      { id: 'reservation', name: 'Réservation en ligne', text: 'Une date, un créneau, et c’est réservé.', price: null, seen: 'mowata' },
      { id: 'inscriptions', name: 'Inscriptions', text: 'Ateliers, stages, sorties : chacun garde sa place.', price: null, seen: 'congres-guyane' },
      { id: 'alertes', name: 'Liste d’attente par e-mail', text: 'Vos clients sont prévenus dès l’ouverture.', price: null, seen: 'crazy-yoles' },
    ],
  },
  {
    id: 'vendre',
    name: 'Vendre',
    line: 'Encaissez sans être au comptoir.',
    colors: { bg: '#5b2be0', fg: '#ffffff' },
    formula: 'e-commerce', // renvoie vers la formule quand l'option ne suffit pas
    options: [
      { id: 'paiement', name: 'Paiement en ligne', text: 'Votre client règle au moment de réserver.', price: null },
      { id: 'billetterie', name: 'Billetterie', text: 'Vos places en vente, le lien partout.', price: null },
    ],
  },
  {
    id: 'etre-trouve',
    name: 'Être trouvé',
    line: 'Par Google, et dans la bonne langue.',
    colors: { bg: '#f3efe7', fg: '#0b1622' },
    options: [
      { id: 'pages-specialite', name: 'Pages par spécialité', text: 'Une réponse précise à chaque recherche.', price: null, seen: 'cabinet-alma' },
      { id: 'langues', name: 'Plusieurs langues', text: 'Le même site, pour vos visiteurs étrangers.', price: null, seen: 'mowata' },
      { id: 'blog', name: 'Blog', text: 'Vos conseils, qui travaillent dans la durée.', price: null },
    ],
  },
  {
    id: 'convaincre',
    name: 'Convaincre',
    line: 'Montrez, on vous croira.',
    colors: { bg: '#ff8468', fg: '#1b1220' },
    options: [
      { id: 'galerie', name: 'Galerie photo', text: 'Vos chantiers, vos événements, bien rangés.', price: null, seen: 'aquabat' },
      { id: 'avis', name: 'Avis clients', text: 'La parole de ceux qui sont déjà venus.', price: null, seen: 'crazy-yoles' },
      { id: 'whatsapp', name: 'Bouton WhatsApp', text: 'La question arrive droit sur votre téléphone.', price: null, seen: 'mowata' },
    ],
  },
  {
    id: 'gagner-du-temps',
    name: 'Gagner du temps',
    line: 'Moins d’allers-retours, plus de métier.',
    colors: { bg: '#b9ccff', fg: '#101d45' },
    options: [
      { id: 'devis-detaille', name: 'Demande de devis guidée', text: 'Vous rappelez en sachant déjà tout.', price: null, seen: 'aquabat' },
      { id: 'crm', name: 'Lien avec votre CRM', text: 'Chaque contact file dans votre outil.', price: null },
      { id: 'refonte', name: 'Reprise de votre ancien site', text: 'On garde le bon, on refait le reste.', price: null },
    ],
  },
];

export const euros = (value) => `${String(value).replace(/\B(?=(\d{3})+$)/g, '\u00a0')}\u00a0€`;
