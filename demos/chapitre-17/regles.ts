import * as z from 'zod';
import { schemaInscription } from '../../etapes/chapitre-17/interface/src/inscriptions/schema.ts';
import { creerSchemaSession } from '../../etapes/chapitre-17/interface/src/sessions/schema.ts';

const montrer = (titre: string, schema: z.ZodType, valeur: unknown) => {
  const resultat = schema.safeParse(valeur);
  const sortie = resultat.success
    ? resultat.data
    : z.flattenError(resultat.error).fieldErrors;
  console.log(`${titre} :`, sortie);
};

const demande = {
  sessionId: 's3',
  prenom: '  Amina ',
  nom: 'Trabelsi',
  courriel: ' amina@exemple.example ',
  objectif: '',
};
montrer('Demande', schemaInscription, demande);
montrer('Sans nom', schemaInscription, { ...demande, nom: '   ' });
montrer('Champ en trop', schemaInscription, { ...demande, role: 'admin' });

const session = creerSchemaSession(() => '2027-01-10');
const saisie = { debut: '2027-04-12', fin: '2027-04-13', capacite: '12' };
montrer('Session', session, saisie);
montrer('Capacité vide', session, { ...saisie, capacite: '' });
montrer('Capacité 2,5', session, { ...saisie, capacite: '2.5' });
montrer('Capacité « douze »', session, { ...saisie, capacite: 'douze' });
montrer('Fin avant le début', session, { ...saisie, fin: '2027-04-10' });
montrer('Deux défauts', session, {
  ...saisie,
  fin: '2027-04-10',
  capacite: '',
});
montrer('Défaut masqué', session, {
  ...saisie,
  fin: '2027-04-10',
  capacite: 'douze',
});
montrer('Date impossible', session, { ...saisie, debut: '2027-02-30' });
