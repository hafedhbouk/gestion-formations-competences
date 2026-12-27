// Exercice 6
import { estOuverte, placesRestantes } from '../../etapes/chapitre-10/catalogue/src/calculs.js';
import { tauxRemplissage } from './solutions.js';

const somme = (nombres) => nombres.reduce((total, n) => total + n, 0);

export function statistiques(formations, jour) {
  const sessions = formations.flatMap((formation) => formation.sessions);
  const ouvertes = sessions.filter((session) => estOuverte(session, jour));
  const inscrits = somme(sessions.map((session) => session.inscrits));
  const capacite = somme(sessions.map((session) => session.capacite));
  return {
    sessions: sessions.length,
    ouvertes: ouvertes.length,
    places: somme(ouvertes.map(placesRestantes)),
    remplissage: tauxRemplissage({ inscrits, capacite }),
    sansSession: formations
      .filter((formation) => formation.sessions.length === 0)
      .map((formation) => formation.titre),
  };
}
