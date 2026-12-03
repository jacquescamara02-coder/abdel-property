export const PHONE = "73772344";
export const PHONE2 = "75769494";
export const WA =
  "https://wa.me/22673772344?text=Bonjour%20ABDEL%20IMMO%2C%20je%20souhaite%20avoir%20plus%20d%27informations.";
export const MAPS = "https://maps.google.com/?q=Nagrin,+Ouagadougou,+Burkina+Faso";
export const FACEBOOK = "https://www.facebook.com/abdelimmoburkina";
export const INSTAGRAM = "https://www.instagram.com/tassembedo215";

export const ZONES = [
  "Ouaga 2000 – Extension Sud",
  "Sabtoana",
  "Gelpaz",
  "Cité Diaspora",
  "Ponsomtenga",
  "Tengandogo",
  "Koubri",
  "Garghin",
  "Boulbi",
  "Tanghin-Dassouri",
  "Zone industrielle",
];

export const CATEGORIES: [string, string][] = [
  ["parcelle", "Parcelle"],
  ["terrain", "Terrain"],
  ["villa", "Villa"],
  ["mini-villa", "Mini-villa"],
  ["appartement", "Appartement"],
  ["celibatorium", "Célibatarium"],
  ["residence", "Résidence"],
  ["local_commercial", "Local commercial"],
  ["immeuble_pro", "Immeuble professionnel"],
  ["grande_surface", "Grande surface pour usine, industrie ou ferme"],
  ["projet_industriel", "Projet industriel et autres"],
];

export const categoryLabel = (c: string) => CATEGORIES.find(([k]) => k === c)?.[1] ?? c;
export const statusLabel = (s: string) =>
  s === "loti" ? "Loti" : s === "non_loti" ? "Non loti" : s === "viabilise" ? "Viabilisé" : s;
export const formatPrice = (n: number) => `${new Intl.NumberFormat("fr-FR").format(n).replace(/\s/g, " ")} FCFA`;
export const formatSurface = (v: number, u: string) => (u === "ha" ? `${v} ha` : `${v} m²`);

export const imageFor = (category: string) =>
  ["parcelle", "terrain"].includes(category)
    ? "/images/terrain-ouaga.jpg"
    : ["appartement", "residence"].includes(category)
      ? "/images/residence-ouaga.jpg"
      : "/images/villa-ouaga.jpg";

export const NAV: [string, string, string][] = [
  ["Accueil", "Présentation et offres à la une", "/"],
  ["Nos biens immobiliers", "Catalogue de toutes les offres", "/biens"],
  ["Nos zones d’intervention", "Villes, quartiers et localités", "/biens#zones"],
  ["Terrains & grands projets", "Opportunités foncières et professionnelles", "/biens#grands-projets"],
  ["Nos services", "Accompagnement et gestion immobilière", "/services"],
  ["Galerie", "ABDEL IMMO en images", "/galerie"],
  ["Publier une annonce", "Propriétaires et partenaires", "/services#publier"],
  ["À propos", "Notre entreprise et nos engagements", "/services#a-propos"],
  ["Prise de rendez-vous", "Demande de visite et renseignements", "/contact#rendez-vous"],
];
