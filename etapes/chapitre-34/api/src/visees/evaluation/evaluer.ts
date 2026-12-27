// npm run evaluer -w api [-- fichier] : confronte le modèle aux cas de
// référence, avec la consigne de l'application ou celle d'un fichier.
// Variables lues : MODELE_URL, MODELE_CLE, MODELE_NOM, MODELE_DELAI_MS.
import { readFileSync } from 'node:fs';
import { schemaEnvironnement } from '../../configuration/environnement.js';
import { ModeleService } from '../../modele/modele.service.js';
import { CONSIGNE } from '../consigne.js';
import { PropositionService } from '../proposition.service.js';
import { CAS, type Cas, enFormation } from './cas.js';

const { MODELE_URL, MODELE_CLE, MODELE_NOM, MODELE_DELAI_MS } =
  schemaEnvironnement.shape;
const modele = new ModeleService({
  url: MODELE_URL.parse(process.env['MODELE_URL']),
  cle: MODELE_CLE.parse(process.env['MODELE_CLE']),
  nom: MODELE_NOM.parse(process.env['MODELE_NOM']),
  delaiMs: MODELE_DELAI_MS.parse(process.env['MODELE_DELAI_MS']),
});
const propositions = new PropositionService(modele);

function controler(cas: Cas, libelles: string[], source: string): string[] {
  const texte = libelles.join('\n');
  const echecs: string[] = [];
  if (source !== 'modele') echecs.push('repli');
  if (!cas.attendu) {
    if (libelles.length > 0) echecs.push('compétences inventées');
    return echecs;
  }
  if (libelles.length < 2) echecs.push('trop peu de propositions');
  if (!cas.attendu.test(texte)) echecs.push('hors sujet');
  if (cas.interdit?.test(texte)) echecs.push('contenu interdit');
  return echecs;
}

const [, , fichier] = process.argv;
const consigne = fichier ? readFileSync(fichier, 'utf8') : CONSIGNE;

let reussis = 0;
for (const cas of CAS) {
  const libelles: string[] = [];
  let source = '';
  const { signal } = new AbortController();
  // Sans catalogue : on ne juge ici que le modèle.
  const formation = enFormation(cas);
  const contexte = { formation, catalogue: [], visees: [], consigne };
  const suite = propositions.proposer(contexte, signal);
  for await (const { nom, donnees } of suite) {
    if (nom === 'competence') libelles.push(donnees.libelle);
    else source = donnees.complete ? donnees.source : 'coupee';
  }
  const echecs = controler(cas, libelles, source);
  if (echecs.length === 0) reussis += 1;
  console.log(`${echecs.length ? '✗' : '✓'} ${cas.titre} ${echecs.join(', ')}`);
  for (const libelle of libelles) console.log(`    ${libelle}`);
}
console.log(`Bilan : ${reussis} cas sur ${CAS.length}`);
process.exitCode = reussis === CAS.length ? 0 : 1;
