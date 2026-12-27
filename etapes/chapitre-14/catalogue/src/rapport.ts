import formationsJson from './donnees/formations.json' with { type: 'json' };
import inscriptionsJson from './donnees/inscriptions.json' with { type: 'json' };
import sessionsJson from './donnees/sessions.json' with { type: 'json' };
import { lireListe } from './commun/lecture.ts';
import { heuresParDomaine, resumer } from './formations/catalogue.ts';
import { LIBELLES } from './formations/domaines.ts';
import { estFormation } from './formations/gardes.ts';
import { estInscription } from './inscriptions/gardes.ts';
import { estSession } from './sessions/gardes.ts';

const jour = process.argv[2] ?? '2027-04-01';
const formations = lireListe(formationsJson, estFormation);
const sessions = lireListe(sessionsJson, estSession);
const inscriptions = lireListe(inscriptionsJson, estInscription);

const ecartes =
  formationsJson.length -
  formations.length +
  sessionsJson.length -
  sessions.length +
  inscriptionsJson.length -
  inscriptions.length;
if (ecartes > 0) console.warn(`${ecartes} élément(s) écarté(s)`);

console.log(`Sessions ouvertes au ${jour}`);
for (const r of resumer(formations, sessions, inscriptions, jour)) {
  console.log(`${r.debut}  ${r.titre} : ${r.places} place(s)`);
}

console.log('\nHeures par domaine');
for (const [domaine, heures] of heuresParDomaine(formations)) {
  console.log(`${LIBELLES[domaine]} : ${heures}`);
}
