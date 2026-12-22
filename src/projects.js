/* ═══════════════════════════════════════════════════════════════════════════
   Projets clients — unique source de vérité

   Cette liste alimente le bento de la home, la page /projets/ (titre compris),
   le panneau « Projets » de la barre et la colonne du pied de page. Le tout est
   écrit dans le HTML au build par vite-plugin-projects.js.

   AJOUTER UN CLIENT
   1. Déposer quatre captures dans public/projets/ :
        <slug>-1440.webp    haut de page en version ordinateur, 1440 × 3300
        <slug>-800.webp     la même, réduite à 800 px de large
        <slug>-mobile.webp  haut de page en version téléphone, 520 × 2533
        <slug>-mini.webp    le haut de la version ordinateur, 288 × 192
   2. Ajouter une entrée ci-dessous. Elle apparaît aussitôt sur /projets/.
   3. `action` complète le titre de /projets/ : « on … ». Un verbe et un nom,
      18 caractères au plus. Sans elle, le projet n'est pas cité dans le titre.
   4. `bento` est facultatif : sans lui, le projet reste sur /projets/ seulement.
      Les gabarits (xl, wide, tilt, tall, duo, half) pavent exactement la grille
      de la home ; pour y faire entrer un client, on reprend le gabarit d'un autre.

   5. `soon: true` : le site n'est pas encore sorti. Le projet se montre sur
      /projets/ avec « Bientôt en ligne » à la place du lien. LE JOUR DE LA
      SORTIE : retirer la ligne `soon`, et ajouter une `action` si on veut le
      citer dans le titre.

   Uniquement de vrais clients. Jamais de démo.
   ═══════════════════════════════════════════════════════════════════════════ */

export const PROJECTS = [
  {
    slug: 'mowata',
    name: 'Mowata',
    action: 'réserve un bateau',
    line: 'Excursions en bateau, Martinique',
    url: 'https://mowata.com/',
    pitch: "Vendre les journées bateau sur les îlets du François. La mer d'abord, le prix juste après, la réservation à portée de pouce.",
    features: ['Réservation en ligne', 'WhatsApp', 'Français et anglais'],
    colors: { bg: '#ffb71f', fg: '#06222f' },
    bento: 'xl',
  },
  {
    slug: 'congres-guyane',
    name: 'Congrès Enfance Jeunesse',
    action: 'prépare un congrès',
    line: 'Congrès, Guyane',
    url: 'https://cej-guyane.com/',
    pitch: "Six jours d'événement, des ateliers pour chaque public et un programme qui se lit d'un coup d'œil, de l'enfant à l'élu.",
    features: ["Réservation d'ateliers", 'Programme jour par jour', 'Infos pratiques'],
    colors: { bg: '#0f8a6d', fg: '#ffffff' },
    bento: 'wide',
  },
  {
    slug: 'gala-excellence',
    name: "Gala de l'Excellence Sportive",
    action: 'revit un gala',
    line: 'Cérémonie, Guyane',
    url: 'https://galadelexcellence-guyane.fr/',
    pitch: "La cérémonie qui met en lumière les bénévoles du sport guyanais. Avant la soirée, on y découvre les candidats ; après, on y retrouve ses photos.",
    features: ['Présentation des candidats', 'Photothèque', 'Résultats'],
    colors: { bg: '#5b2be0', fg: '#ffffff' },
    bento: 'tilt',
  },
  {
    slug: 'cabinet-alma',
    name: 'Cabinet Alma',
    action: 'prend rendez-vous',
    line: 'Ostéopathes, Ferney-Voltaire',
    url: 'https://www.cabinet-alma.fr/',
    pitch: 'Rassurer avant la première séance. Des visages, des réponses claires pour chaque patient, et le rendez-vous toujours à un clic.',
    features: ['Prise de rendez-vous', 'Pages par spécialité', 'Profils des praticiens'],
    colors: { bg: '#d9e1ff', fg: '#14213d' },
    bento: 'tall',
  },
  {
    slug: 'crazy-yoles',
    name: 'Crazy Yoles Tour',
    action: 'guette les yoles',
    line: 'Catamaran et fête, Martinique',
    url: 'https://www.crazyyolestour.fr/',
    pitch: "Le Tour des Yoles vécu depuis la mer. Un site qui met l'ambiance avant même de monter à bord.",
    features: ["Alerte d'ouverture des ventes", 'Offre entreprises et CSE', 'Avis des passagers'],
    colors: { bg: '#ff8468', fg: '#1b1220' },
    bento: 'duo',
  },
  {
    slug: 'aquabat',
    name: 'Aquabat Concept',
    action: 'demande un devis',
    line: 'Travaux et rénovation, Martinique',
    url: 'https://www.aquabatconcept.fr/',
    pitch: "Transformer une visite en demande de devis. Les services sont clairs, les chantiers parlent d'eux-mêmes, le téléphone est toujours visible.",
    features: ['Devis gratuit en ligne', 'Galerie de chantiers', 'Appel et WhatsApp'],
    colors: { bg: '#f3efe7', fg: '#1f2937' },
    bento: 'half',
  },
  {
    slug: 'bonne-glace',
    name: 'La Bonne Glace',
    line: 'Glaces artisanales, Martinique',
    url: 'https://labonneglace.com/',
    pitch: 'Donner envie avant même de goûter. Chaque glace a sa fiche, ses fruits et son caractère, et la réservation part en un message.',
    features: ['Fiche pour chaque glace', 'Réservation par WhatsApp', 'Retrait au point de vente'],
    colors: { bg: '#c9184f', fg: '#ffffff' },
    soon: true,
  },
  {
    slug: 'ad-travel',
    name: 'AD+ Travel',
    line: 'Voyages sur mesure et conciergerie',
    url: 'https://www.adplustravel.com/',
    pitch: "Faire voyager dès la première image. Des destinations, des idées de séjour, et une personne qui répond pour dessiner la suite.",
    features: ['Demande de voyage', 'Destinations et inspirations', 'Demande de rappel'],
    colors: { bg: '#2a2858', fg: '#f1deb0' },
    soon: true,
  },
  {
    slug: 'cent-pourcent-local',
    name: '100% Local',
    line: 'T-shirts créoles, Martinique',
    url: 'https://www.100pourcentlocal.fr/',
    pitch: "Un proverbe créole, un artiste d'ici, un t-shirt. La boutique les accroche sur un portant et raconte l'histoire de chaque capsule.",
    features: ['Boutique en ligne', 'Commande sans compte', 'Livraison Martinique et France'],
    colors: { bg: '#ffc49a', fg: '#4a1508' },
    soon: true,
  },
];
