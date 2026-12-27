import { Refus } from '../commun/refus.js';

export const titreDejaUtilise = () =>
  new Refus('titre-deja-utilise', 'Une formation porte ce titre.');
