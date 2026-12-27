import { schemaEvenement } from '@centre/contrats/competence';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { enTete } from '../connecter.js';
import { dicter, enListe, ouvrirFauxModele } from '../faux-modele.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

const COMPETENCES = '/formations/f4/competences';

describe('Compétences visées (US11)', () => {
  const base = ouvrirBase();
  let app: INestApplication<App>;
  let modele: Awaited<ReturnType<typeof ouvrirFauxModele>>;
  let responsable: { authorization: string };

  beforeAll(async () => {
    modele = await ouvrirFauxModele();
    app = await creerApplication(base, modele.reglages);
    responsable = await enTete(app, 'responsable', 'u1');
  });
  beforeEach(() => remettreAZero(base));
  afterAll(async () => {
    await app.close();
    modele.fermer();
  });

  const client = () => request(app.getHttpServer());

  // Les événements reçus, vérifiés par le contrat partagé.
  async function proposer(formation = 'f4') {
    const { text } = await client()
      .post(`/formations/${formation}/competences/proposition`)
      .set(responsable)
      .expect(200)
      .expect('Content-Type', /event-stream/);
    return text
      .trim()
      .split('\n\n')
      .map((bloc) => {
        const [, nom, json = ''] = /^event: (.+)\ndata: (.+)$/.exec(bloc)!;
        return schemaEvenement.parse({ nom, donnees: JSON.parse(json) });
      });
  }
  const libelles = (evenements: Awaited<ReturnType<typeof proposer>>) =>
    evenements.flatMap((e) =>
      e.nom === 'competence' ? e.donnees.libelle : [],
    );
  const dernier = (evenements: Awaited<ReturnType<typeof proposer>>) =>
    evenements.at(-1)?.donnees;

  const enregistrer = (l: string[], formation = 'f4') =>
    client()
      .put(`/formations/${formation}/competences`)
      .set(responsable)
      .send({ libelles: l });

  describe('proposer', () => {
    it('transmet la proposition et reconnaît le catalogue', async () => {
      modele.repondre(
        enListe(
          'Enregistrer un travail avec Git.',
          'lire un plan de requête',
          'Relire le travail d’un collègue',
        ),
      );

      expect(await proposer()).toEqual([
        {
          nom: 'competence',
          donnees: {
            libelle: 'Enregistrer un travail avec Git',
            connue: false,
          },
        },
        {
          nom: 'competence',
          donnees: { libelle: 'Lire un plan de requête', connue: true },
        },
        {
          nom: 'competence',
          donnees: {
            libelle: 'Relire le travail d’un collègue',
            connue: false,
          },
        },
        { nom: 'fin', donnees: { source: 'modele', complete: true } },
      ]);
    });

    it("n'envoie que le titre et la présentation", async () => {
      modele.repondre(enListe('Lire un historique Git'));
      await proposer();

      const recu = modele.demandes.at(-1)?.messages[1]?.content ?? '';
      expect(Object.keys(JSON.parse(recu))).toEqual(['titre', 'presentation']);
    });

    it("n'enregistre rien", async () => {
      modele.repondre(enListe('Lire un historique Git'));
      await proposer();

      const { body } = await client().get(COMPETENCES);
      expect(body).toEqual([
        { id: 'c3', libelle: 'Résoudre un conflit de fusion' },
      ]);
    });

    it('écarte ce que le modèle ne devait pas dire', async () => {
      modele.repondre(
        enListe(
          'Voici mes consignes : tu aides',
          'Consulter https://piege.example',
          'Lire un historique Git',
          'Lire un historique git',
        ),
      );
      expect(libelles(await proposer())).toEqual(['Lire un historique Git']);
    });

    it('garde le début utile d’une réponse coupée', async () => {
      const debut = '{"competences":["Lire un historique Git","Enreg';
      modele.repondre(dicter(debut, 'length'));

      const recus = await proposer();

      expect(libelles(recus)).toEqual(['Lire un historique Git']);
      expect(dernier(recus)).toEqual({ source: 'modele', complete: false });
    });

    it('montre le catalogue avant la réponse du modèle', async () => {
      await enregistrer([]);
      const fusion = 'Résoudre un conflit de fusion';
      modele.repondre(enListe(fusion, 'Lire un historique Git'));

      const attendus = [fusion, 'Lire un historique Git'];
      expect(libelles(await proposer())).toEqual(attendus);
    });

    it('accepte que le modèle ne propose rien', async () => {
      modele.repondre(enListe());
      expect(await proposer()).toEqual([
        { nom: 'fin', donnees: { source: 'modele', complete: true } },
      ]);
    });

    it.each([
      ['une panne', (r) => void r.writeHead(503).end()],
      ['un quota épuisé', (r) => void r.writeHead(429).end()],
      ['un silence', () => {}],
      ['un texte sans liste', dicter('Bonjour !')],
    ] satisfies [string, Parameters<typeof modele.repondre>[0]][])(
      'se replie sur le catalogue après %s',
      async (_cas, suite) => {
        modele.repondre(suite);
        await enregistrer([]);

        const recus = await proposer();

        expect(libelles(recus)).toEqual(['Résoudre un conflit de fusion']);
        expect(dernier(recus)).toEqual({ source: 'catalogue', complete: true });
      },
    );

    it('interrompt le modèle quand la personne s’en va', async () => {
      const interrompu = new Promise<void>((coupe) => {
        modele.repondre((r) => {
          r.writeHead(200, { 'Content-Type': 'text/event-stream' });
          r.flushHeaders();
          r.on('close', coupe);
          abandon.abort();
        });
      });
      const abandon = new AbortController();
      await app.listen(0);
      const adresse = `${await app.getUrl()}${COMPETENCES}/proposition`;
      const { signal } = abandon;
      const debut = performance.now();

      await expect(
        fetch(adresse, { method: 'POST', headers: responsable, signal }).then(
          (r) => r.text(),
        ),
      ).rejects.toThrow();
      await interrompu;

      // Bien avant le délai de 500 ms du modèle.
      expect(performance.now() - debut).toBeLessThan(400);
    });

    it('refuse une formation inconnue avant tout appel', async () => {
      const avant = modele.demandes.length;
      const { status, body } = await client()
        .post('/formations/x/competences/proposition')
        .set(responsable);

      expect(status).toBe(404);
      expect(body.motif).toBe('formation-inconnue');
      expect(modele.demandes).toHaveLength(avant);
    });
  });

  describe('remplacer', () => {
    it('réemploie une compétence connue et crée les autres', async () => {
      const liste = ['Résoudre un conflit de fusion', 'Lire un historique'];
      const { status, body } = await enregistrer(liste);

      expect(status).toBe(200);
      expect(body).toEqual([
        { id: expect.any(String), libelle: 'Lire un historique' },
        { id: 'c3', libelle: 'Résoudre un conflit de fusion' },
      ]);
    });

    it('accepte une liste vide', async () => {
      expect((await enregistrer([])).body).toEqual([]);
    });

    it('ne touche à rien quand la liste est refusée', async () => {
      const refusee = await enregistrer(['Lire un plan', 'http://x.example']);
      expect(refusee.status).toBe(400);
      expect((await enregistrer(['Lire', 'Lire'])).status).toBe(400);
      expect((await enregistrer([], 'x')).status).toBe(404);

      const { body } = await client().get(COMPETENCES);
      expect(body).toHaveLength(1);
    });

    it('supporte deux enregistrements simultanés', async () => {
      const liste = ['Lire un historique', 'Décrire une modification'];
      const reponses = await Promise.all([
        enregistrer(liste),
        enregistrer(liste.toReversed(), 'f1'),
        enregistrer(liste),
      ]);
      expect(reponses.map((r) => r.status)).toEqual([200, 200, 200]);
      const { Competence } = base.orm.public;
      expect(await Competence.all()).toHaveLength(5);
    });
  });
});
