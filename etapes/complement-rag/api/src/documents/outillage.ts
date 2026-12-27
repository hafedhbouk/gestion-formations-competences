import { schemaEnvironnement } from '../configuration/environnement.js';
import { ModeleService } from '../modele/modele.service.js';
import { creerClient } from '../prisma/client.js';
import { PassagesService } from './passages.service.js';
import { ReponseService } from './reponse.service.js';
import { VecteursService } from './vecteurs.service.js';

// Les services de l'application, pour un programme sans serveur.
export function preparer(variables: NodeJS.ProcessEnv) {
  const reglages = schemaEnvironnement.parse(variables);
  const base = creerClient(reglages.DATABASE_URL);
  const vecteurs = new VecteursService({
    url: reglages.VECTEURS_URL,
    cle: reglages.VECTEURS_CLE,
    nom: reglages.VECTEURS_NOM,
    // Une indexation entière prend plus de temps qu'une question.
    delaiMs: 120_000,
    distanceMax: reglages.VECTEURS_DISTANCE_MAX,
  });
  const passages = new PassagesService(base, vecteurs);
  const modele = new ModeleService({
    url: reglages.MODELE_URL,
    cle: reglages.MODELE_CLE,
    nom: reglages.MODELE_NOM,
    delaiMs: reglages.MODELE_DELAI_MS,
  });
  const reponses = new ReponseService(passages, vecteurs, modele);
  return { base, passages, reponses, vecteurs };
}
