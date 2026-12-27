import { createServer } from 'node:http';
import { json } from 'node:stream/consumers';
import * as z from 'zod';
import { creerSchemaSession } from '../../etapes/chapitre-17/interface/src/sessions/schema.ts';

const schema = creerSchemaSession(() => '2027-01-10');

createServer(async (requete, reponse) => {
  const repondre = (code: number, valeur: unknown) => {
    reponse.writeHead(code, { 'Content-Type': 'application/json' });
    reponse.end(`${JSON.stringify(valeur)}\n`);
  };

  const corps = await json(requete).catch(() => ({}));
  const resultat = schema.safeParse(corps);
  if (!resultat.success) {
    const { fieldErrors } = z.flattenError(resultat.error);
    return repondre(400, { erreurs: fieldErrors });
  }
  return repondre(201, resultat.data);
}).listen(4017, () => console.log('http://localhost:4017'));
