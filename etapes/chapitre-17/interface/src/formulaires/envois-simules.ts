import type { DemandeInscription } from '../inscriptions/schema.ts';
import type { NouvelleSession } from '../sessions/schema.ts';
import type { Reponse } from './useFormulaire.ts';

// Remplacé au chapitre 18 par des appels à l'API.
const attendre = () => new Promise((suite) => setTimeout(suite, 800));

export async function simulerInscription(
  demande: DemandeInscription,
): Promise<Reponse> {
  await attendre();
  if (demande.courriel.startsWith('panne@')) throw new Error('panne simulée');
  return demande.courriel.startsWith('inscrit@')
    ? { ok: false, message: 'Vous êtes déjà inscrit à cette session.' }
    : {
        ok: true,
        message: `Merci ${demande.prenom}, votre place est réservée.`,
      };
}

export async function simulerSession(
  session: NouvelleSession,
): Promise<Reponse> {
  await attendre();
  return {
    ok: true,
    message: `Session ouverte pour ${session.capacite} places.`,
  };
}
