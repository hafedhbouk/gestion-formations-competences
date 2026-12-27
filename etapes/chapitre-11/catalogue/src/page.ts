import formationsJson from './donnees/formations.json' with { type: 'json' };
import inscriptionsJson from './donnees/inscriptions.json'
  with { type: 'json' };
import sessionsJson from './donnees/sessions.json' with { type: 'json' };
import { resumer } from './catalogue.ts';
import {
  lireFormations, lireInscriptions, lireSessions,
} from './lecture.ts';

const ouvertes = resumer(
  lireFormations(formationsJson),
  lireSessions(sessionsJson),
  lireInscriptions(inscriptionsJson),
  '2027-04-01',
);
const zone = document.querySelector('#resume');
if (zone !== null) {
  zone.textContent = `${ouvertes.length} formations ont une session ouverte.`;
}
