import type { Role } from '@centre/contrats/compte';
import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { lireDossier } from '../../src/documents/lire-dossier.js';
import { PassagesService } from '../../src/documents/passages.service.js';
import { enTete } from '../connecter.js';
import { dicter, ouvrirFauxModele } from '../faux-modele.js';
import { ouvrirFauxVecteurs } from '../faux-vecteurs.js';
import { creerApplication, ouvrirBase } from './preparation.js';

const FRAIS = 'Frais de déplacement : quels trajets sont remboursés ?';
const REPAS = 'Combien coûte le repas au restaurant du partenaire ?';

describe('Recherche dans les documents', () => {
  const base = ouvrirBase();
  let app: INestApplication<App>;
  let modele: Awaited<ReturnType<typeof ouvrirFauxModele>>;
  let vecteurs: Awaited<ReturnType<typeof ouvrirFauxVecteurs>>;

  beforeAll(async () => {
    modele = await ouvrirFauxModele();
    vecteurs = await ouvrirFauxVecteurs();
    app = await creerApplication(base, modele.reglages, vecteurs.reglages);
    await app.get(PassagesService).remplacer(lireDossier('documents'));
  });
  beforeEach(() => void vecteurs.repondre(200));
  afterAll(async () => {
    await app.close();
    modele.fermer();
    vecteurs.fermer();
  });

  const demander = async (question: string, role: Role = 'apprenant') =>
    request(app.getHttpServer())
      .post('/documents/questions')
      .set(await enTete(app, role))
      .send({ question });
  const lire = async (id: string, role: Role = 'apprenant') =>
    request(app.getHttpServer())
      .get(`/documents/${id}`)
      .set(await enTete(app, role));
  const chercher = (question: string, role: Role) =>
    app.get(PassagesService).chercher(question, role, 27);
  // Le modèle cite toujours le premier passage reçu.
  const rediger = (extrait: string, reponse: string, trouve = true) =>
    dicter(
      JSON.stringify({
        extraits: [{ passage: 1, extrait }],
        trouve,
        reponse,
      }),
    );

  it('met le passage attendu en premier', async () => {
    const [premier] = await chercher(FRAIS, 'formateur');
    expect(premier).toMatchObject({
      documentId: 'guide-formateur',
      ancre: 'frais-de-deplacement',
    });
  });

  it('ne trouve jamais un passage réservé pour un apprenant', async () => {
    const pour = async (role: Role) =>
      new Set((await chercher(FRAIS, role)).map((p) => p.documentId));

    expect(await pour('formateur')).toContain('guide-formateur');
    expect(await pour('apprenant')).not.toContain('guide-formateur');
  });

  it('n’envoie au modèle aucun passage réservé', async () => {
    modele.repondre(rediger('', '', false));
    const avant = modele.demandes.length;
    await demander(FRAIS);

    expect(modele.demandes).toHaveLength(avant + 1);
    const recu = JSON.stringify(modele.demandes.at(-1));
    expect(recu).not.toContain('60 dinars');
  });

  it('répond avec un lien écrit par le programme', async () => {
    modele.repondre(rediger('Le repas coûte 8 dinars', '8 dinars.'));
    const { status, body } = await demander(REPAS);

    expect(status).toBe(200);
    expect(body).toEqual({
      statut: 'repondu',
      reponse: '8 dinars.',
      sources: [
        {
          titre: 'Accueil dans les locaux du partenaire',
          rubrique: 'Pause déjeuner',
          lien: '/documents/salle-partenaire#pause-dejeuner',
        },
      ],
    });
  });

  it('montre les passages quand l’extrait n’existe pas', async () => {
    modele.repondre(rediger('Le repas est offert à tous', 'Il est offert.'));
    const { body } = await demander(REPAS);

    expect(body.statut).toBe('extraits');
    expect(body.reponse).not.toContain('offert');
    expect(body.sources[0].rubrique).toBe('Pause déjeuner');
  });

  it('montre les passages quand le modèle est en panne', async () => {
    modele.repondre((r) => void r.writeHead(503).end());
    expect((await demander(REPAS)).body.statut).toBe('extraits');
  });

  it('dit qu’il ne trouve pas', async () => {
    modele.repondre(rediger('', '', false));
    expect((await demander(REPAS)).body).toMatchObject({
      statut: 'introuvable',
      sources: [],
    });
  });

  it('n’appelle pas le modèle quand rien n’est proche', async () => {
    const avant = modele.demandes.length;
    const { body } = await demander('Xylophone zéphyr kangourou ?');

    expect(body.statut).toBe('introuvable');
    expect(modele.demandes).toHaveLength(avant);
  });

  it('annonce une recherche indisponible', async () => {
    vecteurs.repondre(503);
    const { status, body } = await demander(REPAS);

    expect(status).toBe(503);
    expect(body.motif).toBe('recherche-indisponible');
  });

  it('garde les anciens passages si le calcul échoue', async () => {
    vecteurs.repondre(503);
    const passages = app.get(PassagesService);
    await expect(passages.remplacer(lireDossier('documents'))).rejects.toThrow(
      '503',
    );
    expect(await base.orm.public.Passage.all()).toHaveLength(27);
  });

  it('cache l’existence d’un document réservé', async () => {
    const reserve = await lire('guide-formateur');
    const inconnu = await lire('inconnu');

    expect(reserve.status).toBe(404);
    expect(reserve.body).toEqual(inconnu.body);
    const { body } = await lire('guide-formateur', 'formateur');
    expect(body.rubriques[0].ancre).toBe('preparer-la-salle');
  });

  it('refuse une personne non connectée et une question vide', async () => {
    const { status } = await request(app.getHttpServer())
      .post('/documents/questions')
      .send({ question: REPAS });
    expect(status).toBe(401);
    expect((await demander('  ? ')).status).toBe(400);
  });
});
