import { regleReponse, regleCorrigee } from './regles.mjs';

const terminee = {
  id: 's1', formateur: 'F1', terminee: true, competences: ['Écrire une requête'],
};
const aVenir = { ...terminee, id: 's2', terminee: false };
const active = { session: 's1', statut: 'active' };
const demande = {
  formateur: 'F1', session: terminee, inscription: active,
  competence: 'Écrire une requête',
};

const cas = [
  ['apprenant inscrit, session terminée', demande, 'accord'],
  ['compétence étrangère à la formation',
    { ...demande, competence: 'Dessiner une affiche' }, 'refus'],
  ['formateur d\'une autre session', { ...demande, formateur: 'F2' }, 'refus'],
  ['inscription annulée',
    { ...demande, inscription: { ...active, statut: 'annulée' } }, 'refus'],
  ['session qui n\'a pas commencé',
    { ...demande, session: aVenir, inscription: { ...active, session: 's2' } },
    'refus'],
];

const regles = { reponse: regleReponse, corrige: regleCorrigee };
const regle = regles[process.argv[2]];
if (!regle) {
  console.error('Utilisation : node essai.mjs reponse, ou node essai.mjs corrige');
  process.exit(2);
}

let ecarts = 0;
for (const [nom, donnees, attendu] of cas) {
  const obtenu = regle(donnees);
  if (obtenu !== attendu) ecarts += 1;
  console.log(`${obtenu === attendu ? 'conforme' : 'ÉCART   '}  ${nom} : ${obtenu}`);
}
console.log(`${ecarts} écart(s) sur ${cas.length} cas`);
process.exitCode = ecarts ? 1 : 0;
