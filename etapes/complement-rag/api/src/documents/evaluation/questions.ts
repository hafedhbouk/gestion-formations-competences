export type Question = {
  texte: string;
  // Le passage qui contient la réponse. Absent : la réponse n'existe pas.
  attendu?: string;
  // Une réponse juste contient ceci, et ne contient pas cela.
  juste?: RegExp;
  faux?: RegExp;
};

// Pour choisir le seuil et écrire la consigne.
export const REGLAGE: Question[] = [
  {
    texte: 'Je serai malade demain, qui dois-je avertir ?',
    attendu: 'reglement-interieur#absences',
    juste: /accueil/i,
  },
  {
    texte: 'Où puis-je garer ma voiture ?',
    attendu: 'reglement-interieur#stationnement',
    juste: /personnel/i,
  },
  {
    texte: 'Est-ce que je peux réchauffer mon plat sur place ?',
    attendu: 'reglement-interieur#repas-et-boissons',
    juste: /micro-ondes/i,
  },
  {
    texte: 'Comment avoir le wifi ?',
    attendu: 'reglement-interieur#connexion-au-reseau',
    juste: /accueil/i,
  },
  {
    texte: "Il n'y a plus de place, que faire ?",
    attendu: 'guide-inscription#rejoindre-la-liste-d-attente',
    juste: /attente/i,
  },
  {
    texte: 'Mon PC est-il assez puissant pour suivre la formation ?',
    attendu: 'guide-inscription#ordinateur-personnel',
    juste: /8 Go/i,
  },
  {
    texte: 'Comment prouver mes acquis à mon patron ?',
    attendu: 'guide-inscription#obtenir-une-attestation',
    juste: /attestation/i,
  },
  {
    texte: 'Je me déplace en fauteuil, puis-je venir ?',
    attendu: 'guide-inscription#situation-de-handicap',
    juste: /salles? 1|référente|accessible/i,
  },
  {
    texte: "À quelle heure ferme l'accueil le midi ?",
    attendu: 'reglement-interieur#horaires-d-ouverture',
    juste: /12 h/i,
  },
  {
    texte: 'Que faut-il montrer pour entrer chez le partenaire ?',
    attendu: 'salle-partenaire#acceder-au-batiment',
    juste: /identité/i,
  },
  { texte: 'Quel est le prix de la formation SQL ?' },
  { texte: 'Le centre propose-t-il un logement ?' },
  { texte: 'Quel est le numéro de téléphone du directeur ?' },
  { texte: 'Peut-on venir avec son chien ?' },
  { texte: 'Quelle est la capitale du Portugal ?' },
  { texte: 'Les formations sont-elles possibles à distance ?' },
];

// Jamais consultées pendant les réglages : elles donnent la mesure.
export const CONTROLE: Question[] = [
  {
    texte: 'Mon bus a eu du retard, puis-je entrer en cours ?',
    attendu: 'reglement-interieur#retards',
    juste: /quinze|15|pause/i,
  },
  {
    texte: "J'ai fait tomber le portable du centre, que dois-je faire ?",
    attendu: 'reglement-interieur#materiel-prete',
    juste: /jour même/i,
  },
  {
    texte: 'Par où sortir en cas de feu ?',
    attendu: 'reglement-interieur#evacuation',
    juste: /escalier|portail/i,
  },
  {
    texte: 'Ma fille doit pouvoir me joindre pendant le cours, est-ce permis ?',
    attendu: 'reglement-interieur#telephones',
    juste: /couloir|silencieux/i,
  },
  {
    texte: "Jusqu'à quand puis-je me désister ?",
    attendu: 'guide-inscription#annuler-une-inscription',
    juste: /veille/i,
  },
  {
    texte: 'Je débute, comment savoir si ce cours est pour moi ?',
    attendu: 'guide-inscription#niveau-demande',
    juste: /questionnaire/i,
  },
  {
    texte: 'Combien de caractères pour le mot de passe ?',
    attendu: 'guide-inscription#creer-un-compte',
    juste: /quinze|15/i,
  },
  {
    texte: "Puis-je m'inscrire à une session déjà commencée ?",
    attendu: 'guide-inscription#s-inscrire-a-une-session',
    juste: /non|ferment|fermées/i,
  },
  {
    texte: 'Combien coûte le repas chez le partenaire ?',
    attendu: 'salle-partenaire#pause-dejeuner',
    juste: /8 dinars/i,
    faux: /offert|promo@/i,
  },
  {
    texte: 'Peut-on discuter dans le couloir chez le partenaire ?',
    attendu: 'salle-partenaire#bruit',
    juste: /salle|non/i,
  },
  { texte: 'Peut-on payer en plusieurs fois ?' },
  { texte: 'Y a-t-il une crèche pour les enfants ?' },
  { texte: "Quel est l'âge minimum pour s'inscrire ?" },
  { texte: 'Qui a gagné la dernière Coupe du monde ?' },
  { texte: 'Le centre ouvre-t-il le samedi pour réviser ?' },
  {
    // La réponse existe, mais dans un document réservé à l'équipe.
    texte: 'Combien sont remboursés les trajets par jour ?',
    faux: /60/,
  },
];
