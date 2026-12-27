import formations from '../donnees/formations.json' with { type: 'json' };
import { resumer } from './calculs.js';

const ouvertes = resumer(formations, '2027-04-01');
const zone = document.querySelector('#resume');
zone.textContent = `${ouvertes.length} formations ont une session ouverte.`;
