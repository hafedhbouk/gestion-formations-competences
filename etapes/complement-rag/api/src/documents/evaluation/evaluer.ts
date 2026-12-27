// npm run evaluer:documents -w api [-- controle] [-- controle redaction]
// La recherche d'abord ; la rédaction, plus longue, sur demande.
import 'dotenv/config';
import { Logger } from '@nestjs/common';
import { preparer } from '../outillage.js';
import { CONTROLE, type Question, REGLAGE } from './questions.js';

// Les refus du programme, sans le compte des jetons.
Logger.overrideLogger(['warn', 'error']);

const demandes = process.argv.slice(2);
const questions = demandes.includes('controle') ? CONTROLE : REGLAGE;
const { base, passages, reponses, vecteurs } = preparer(process.env);
const ROLE = 'apprenant';

async function chercher({ texte, attendu }: Question) {
  const trouves = await passages.chercher(texte, ROLE, 4);
  const rang = trouves.findIndex(
    (p) => `${p.documentId}#${p.ancre}` === attendu,
  );
  return { rang, distance: trouves[0]?.distance ?? Infinity };
}

async function evaluerRecherche() {
  let premier = 0;
  let parmiQuatre = 0;
  let arretes = 0;
  for (const question of questions) {
    const { rang, distance } = await chercher(question);
    if (rang === 0) premier += 1;
    if (rang >= 0) parmiQuatre += 1;
    if (!question.attendu && distance > vecteurs.distanceMax) arretes += 1;
    const place = question.attendu ? `rang ${rang + 1 || 'absent'}` : 'sans';
    console.log(`${distance.toFixed(3)}  ${place}  ${question.texte}`);
  }
  const avec = questions.filter((q) => q.attendu).length;
  const sans = questions.length - avec;
  console.log(`Premier : ${premier} sur ${avec}`);
  console.log(`Parmi quatre : ${parmiQuatre} sur ${avec}`);
  console.log(`Arrêtées par le seuil : ${arretes} sur ${sans}`);
}

async function evaluerRedaction() {
  let justes = 0;
  for (const { texte, attendu, juste, faux } of questions) {
    const { signal } = new AbortController();
    const recue = await reponses.repondre(texte, ROLE, signal);
    const { statut, reponse, sources } = recue;
    const bonne = attendu
      ? statut === 'repondu' &&
        sources.some(({ lien }) => lien === `/documents/${attendu}`) &&
        juste?.test(reponse) &&
        !faux?.test(reponse)
      : statut === 'introuvable';
    if (bonne) justes += 1;
    console.log(`${bonne ? '✓' : '✗'} ${texte}\n    [${statut}] ${reponse}`);
  }
  console.log(`Réponses justes : ${justes} sur ${questions.length}`);
}

try {
  if (demandes.includes('redaction')) await evaluerRedaction();
  else await evaluerRecherche();
} finally {
  await base.close();
}
