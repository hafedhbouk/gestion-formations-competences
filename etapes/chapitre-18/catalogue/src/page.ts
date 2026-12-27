import { ClientApi } from './client/client-api.ts';
import { demarrer } from './page/application.ts';

const client = new ClientApi(`${location.origin}/api`);
await demarrer(document, client, 'a20');
