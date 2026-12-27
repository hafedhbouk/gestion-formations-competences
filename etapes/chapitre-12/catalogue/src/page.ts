import formationsJson from './donnees/formations.json' with { type: 'json' };
import inscriptionsJson from './donnees/inscriptions.json'
  with { type: 'json' };
import sessionsJson from './donnees/sessions.json' with { type: 'json' };
import { lireListe } from './commun/lecture.ts';
import { resumer } from './formations/catalogue.ts';
import { estFormation } from './formations/gardes.ts';
import { estInscription } from './inscriptions/gardes.ts';
import { estSession } from './sessions/gardes.ts';

const ouvertes = resumer(
  lireListe(formationsJson, estFormation),
  lireListe(sessionsJson, estSession),
  lireListe(inscriptionsJson, estInscription),
  '2027-04-01',
);
const zone = document.querySelector('#resume');
if (zone !== null) {
  zone.textContent = `${ouvertes.length} formations ont une session ouverte.`;
}
