// npm run indexer -w api : découpe documents/*.md et remplace les passages.
// Après relecture d'un passage signalé : npm run indexer -w api -- --relu
import 'dotenv/config';
import { aRelire } from './decouper.js';
import { lireDossier } from './lire-dossier.js';
import { preparer } from './outillage.js';

const rubriques = lireDossier('documents');
const suspects = aRelire(rubriques);
for (const { documentId, rubrique } of suspects) {
  console.warn(`À relire : ${documentId}, « ${rubrique} »`);
}
if (suspects.length > 0 && !process.argv.includes('--relu')) {
  console.error("Rien n'a été indexé.");
  process.exit(1);
}

const { base, passages } = preparer(process.env);
try {
  await passages.remplacer(rubriques);
  console.log(`${rubriques.length} passages indexés.`);
} finally {
  await base.close();
}
