import { Throttle } from '@nestjs/throttler';
import { schemaEnvironnement } from '../configuration/environnement.js';

const {
  REQUETES_PAR_MINUTE,
  CONNEXIONS_PAR_MINUTE,
  PROPOSITIONS_PAR_HEURE,
  QUESTIONS_PAR_HEURE,
} = schemaEnvironnement.shape;

// Lues à chaque requête : ConfigModule a déjà vérifié ces variables.
export const requetesParMinute = () =>
  REQUETES_PAR_MINUTE.parse(process.env['REQUETES_PAR_MINUTE']);
const connexionsParMinute = () =>
  CONNEXIONS_PAR_MINUTE.parse(process.env['CONNEXIONS_PAR_MINUTE']);

const propositionsParHeure = () =>
  PROPOSITIONS_PAR_HEURE.parse(process.env['PROPOSITIONS_PAR_HEURE']);

// Pour les opérations qu'un attaquant répéterait : connexion, création.
export const LimiterConnexions = () =>
  Throttle({ default: { limit: connexionsParMinute, ttl: 60_000 } });

// Pour les opérations qui coûtent : chaque appel au modèle se paie.
export const LimiterPropositions = () =>
  Throttle({ default: { limit: propositionsParHeure, ttl: 3_600_000 } });

const questionsParHeure = () =>
  QUESTIONS_PAR_HEURE.parse(process.env['QUESTIONS_PAR_HEURE']);

export const LimiterQuestions = () =>
  Throttle({ default: { limit: questionsParHeure, ttl: 3_600_000 } });
