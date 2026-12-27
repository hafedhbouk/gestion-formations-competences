import formationsJson from './donnees/formations.json' with { type: 'json' };
import inscriptionsJson from './donnees/inscriptions.json'
  with { type: 'json' };
import sessionsJson from './donnees/sessions.json' with { type: 'json' };
import { heuresParDomaine, resumer } from './catalogue.ts';
import { LIBELLES } from './domaines.ts';
import {
  lireFormations, lireInscriptions, lireSessions,
} from './lecture.ts';

const jour = process.argv[2] ?? '2027-04-01';
const formations = lireFormations(formationsJson);
const sessions = lireSessions(sessionsJson);
const inscriptions = lireInscriptions(inscriptionsJson);

const ecartes = formationsJson.length - formations.length
  + sessionsJson.length - sessions.length
  + inscriptionsJson.length - inscriptions.length;
if (ecartes > 0) console.warn(`${ecartes} élément(s) écarté(s)`);

console.log(`Sessions ouvertes au ${jour}`);
for (const r of resumer(formations, sessions, inscriptions, jour)) {
  console.log(`${r.debut}  ${r.titre} : ${r.places} place(s)`);
}

console.log('\nHeures par domaine');
for (const [domaine, heures] of heuresParDomaine(formations)) {
  console.log(`${LIBELLES[domaine]} : ${heures}`);
}
