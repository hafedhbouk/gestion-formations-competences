import { Throttle } from '@nestjs/throttler';
import { schemaEnvironnement } from '../configuration/environnement.js';

const { REQUETES_PAR_MINUTE, CONNEXIONS_PAR_MINUTE } =
  schemaEnvironnement.shape;

// Lues à chaque requête : ConfigModule a déjà vérifié ces deux variables.
export const requetesParMinute = () =>
  REQUETES_PAR_MINUTE.parse(process.env['REQUETES_PAR_MINUTE']);
const connexionsParMinute = () =>
  CONNEXIONS_PAR_MINUTE.parse(process.env['CONNEXIONS_PAR_MINUTE']);

// Pour les opérations qu'un attaquant répéterait : connexion, création.
export const LimiterConnexions = () =>
  Throttle({ default: { limit: connexionsParMinute, ttl: 60_000 } });
