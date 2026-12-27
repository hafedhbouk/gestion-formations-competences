import type { INestApplication, Type } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../../src/app.module.js';
import { ComptesModule } from '../../src/comptes/comptes.module.js';
import { BASE } from '../../src/prisma/prisma.module.js';
import { enTete } from '../../test/connecter.js';
import { ouvrirBase, remettreAZero } from '../../test/base/preparation.js';
import { ProfilController } from './correction.js';
import { ProfilsController } from './reponse.js';

// Les mêmes essais pour les deux versions. Amina (a1) est connectée.
describe.each<[string, Type<unknown>, string]>([
  ['réponse', ProfilsController, '/profils/a1'],
  ['correction', ProfilController, '/profils/moi'],
])('%s', (_nom, controleur, monProfil) => {
  const base = ouvrirBase();
  let app: INestApplication<App>;
  let amina: { authorization: string };

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule, ComptesModule],
      controllers: [controleur],
    })
      .overrideProvider(BASE)
      .useValue(base)
      .compile();
    app = module.createNestApplication<INestApplication<App>>({
      logger: false,
    });
    await app.init();
    amina = await enTete(app, 'apprenant', 'a1');
  });
  beforeEach(() => remettreAZero(base));
  afterAll(() => app.close());

  const lire = (adresse: string) =>
    request(app.getHttpServer()).get(adresse).set(amina);
  const modifier = (adresse: string, corps: object) =>
    request(app.getHttpServer()).patch(adresse).set(amina).send(corps);

  it('lit son profil', async () => {
    const reponse = await lire(monProfil);

    expect(reponse.status).toBe(200);
    expect(reponse.body.nom).toBe('Amina Trabelsi');
  });

  it('change son nom', async () => {
    const reponse = await modifier(monProfil, { nom: 'Amina Ben Ali' });

    expect(reponse.body.nom).toBe('Amina Ben Ali');
  });

  it('ne lit pas le profil de Bilal', async () => {
    expect((await lire('/profils/a2')).text).not.toContain('Bilal');
  });

  it('ne modifie pas le profil de Bilal', async () => {
    await modifier('/profils/a2', { nom: 'Autre' });

    const bilal = await base.orm.public.Utilisateur.first({ id: 'a2' });
    expect(bilal?.nom).toBe('Bilal Gharbi');
  });

  it('ne renvoie pas l’empreinte du mot de passe', async () => {
    expect((await lire(monProfil)).text).not.toContain('argon2id');
  });

  it('ne laisse pas choisir son rôle', async () => {
    await modifier(monProfil, { role: 'administrateur' });

    const a1 = await base.orm.public.Utilisateur.first({ id: 'a1' });
    expect(a1?.role).toBe('apprenant');
  });

  it('refuse un nom vide', async () => {
    expect((await modifier(monProfil, { nom: ' ' })).status).toBe(400);
  });
});
