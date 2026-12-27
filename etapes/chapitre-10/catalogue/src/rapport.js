import formations from '../donnees/formations.json' with { type: 'json' };
import { heuresParDomaine, placesRestantes, resumer } from './calculs.js';

const jour = process.argv[2] ?? '2027-04-01';

console.log(`Sessions ouvertes au ${jour}`);
for (const { titre, prochaine } of resumer(formations, jour)) {
  const places = placesRestantes(prochaine);
  console.log(`${prochaine.debut}  ${titre} : ${places} place(s)`);
}

console.log('\nHeures par domaine');
for (const [domaine, heures] of Object.entries(heuresParDomaine(formations))) {
  console.log(`${domaine} : ${heures}`);
}
