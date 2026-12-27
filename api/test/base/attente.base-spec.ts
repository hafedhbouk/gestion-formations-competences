import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { InscriptionsService } from '../../src/inscriptions/inscriptions.service.js';
import { enTete } from '../connecter.js';
import { creerApplication, ouvrirBase, remettreAZero } from './preparation.js';

// Écrits d'après US10, R6 et R7, avant toute ligne du service.
describe('Liste d’attente', () => {
  let app: INestApplication<App>;
  let service: InscriptionsService;
  const base = ouvrirBase();

  beforeAll(async () => {
    app = await creerApplication(base);
    service = app.get(InscriptionsService);
  });
  afterAll(() => app.close());

  // s2 a cinq places : a1 à a4, puis a5 la remplissent. b0 à b9 attendent.
  beforeEach(async () => {
    await remettreAZero(base);
    await base.orm.public.Utilisateur.createAll(
      Array.from({ length: 10 }, (_, i) => ({
        id: `b${i}`,
        nom: `b${i}`,
        courriel: `b${i}@centre.example`,
      })),
    );
    await service.inscrire('s2', 'a5');
  });

  const attendre = async (...personnes: string[]) => {
    for (const id of personnes) await service.rejoindreAttente('s2', id);
  };
  const mienne = async (personne: string) => {
    const miennes = await service.listerMiennes(personne);
    return miennes.findLast(({ session }) => session.id === 's2');
  };
  const etat = async (personne: string) => {
    const { statut, rang } = (await mienne(personne)) ?? {};
    return [statut, rang];
  };
  const quitter = async (personne: string) =>
    service.annuler((await mienne(personne))!.id, personne);

  it('donne un rang, sans prendre de place (scénario 1)', async () => {
    await attendre('b0');
    const reponse = await request(app.getHttpServer())
      .post('/sessions/s2/attente')
      .set(await enTete(app, 'apprenant', 'b1'));

    expect(reponse.status).toBe(201);
    expect(reponse.body.statut).toBe('en_attente');
    expect(await etat('b1')).toEqual(['en_attente', 2]);
    const sessions = await request(app.getHttpServer()).get(
      '/formations/f1/sessions',
    );
    expect(sessions.body[1].placesRestantes).toBe(0);
  });

  it.each([
    ['s3', 'b0', 'places-disponibles'],
    ['s1', 'b0', 'session-commencee'],
    ['s9', 'b0', 'session-inconnue'],
    ['s2', 'a1', 'deja-inscrit'],
    ['s2', 'b9', 'deja-en-attente'],
  ])('refuse %s à %s : %s (scénarios 2 et 3)', async (s, id, motif) => {
    await attendre('b9');

    await expect(service.rejoindreAttente(s, id)).rejects.toMatchObject({
      motif,
    });
    expect(await etat('b9')).toEqual(['en_attente', 1]);
  });

  it('inscrit la première personne en attente (scénario 4)', async () => {
    await attendre('b1', 'b0');
    await quitter('a1');

    expect(await etat('a1')).toEqual(['annulee', null]);
    expect(await etat('b1')).toEqual(['active', null]);
    expect(await etat('b0')).toEqual(['en_attente', 1]);
  });

  it('respecte l’ordre d’arrivée', async () => {
    const file = ['b5', 'b2', 'b4', 'b0', 'b3', 'b1'];
    await attendre(...file);

    const rangs = await Promise.all(file.map(etat));
    expect(rangs.map(([, rang]) => rang)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it('laisse les places en l’état si l’on renonce (scénario 5)', async () => {
    await attendre('b0', 'b1');
    await quitter('b0');

    expect(await etat('b0')).toEqual(['annulee', null]);
    expect(await etat('b1')).toEqual(['en_attente', 1]);
  });

  it('n’inscrit qu’une personne si l’on annule deux fois', async () => {
    await attendre('b0', 'b1');
    const { id } = (await mienne('a1'))!;

    // Un double clic, puis une demande renvoyée plus tard.
    await Promise.all([service.annuler(id, 'a1'), service.annuler(id, 'a1')]);
    await service.annuler(id, 'a1');

    expect(await etat('b0')).toEqual(['active', null]);
    expect(await etat('b1')).toEqual(['en_attente', 1]);
  });

  it('garde les places pleines malgré les départs (scénario 6)', async () => {
    await attendre('b0', 'b1', 'b2', 'b3', 'b4', 'b5');

    // Trois inscrits partent, deux personnes en attente renoncent.
    const partants = ['a1', 'b0', 'a2', 'b1', 'a3'];
    const departs = await Promise.allSettled(partants.map(quitter));

    expect(departs.filter((d) => d.status === 'rejected')).toEqual([]);
    const { Inscription } = base.orm.public;
    const compter = (statut: 'active' | 'en_attente') =>
      Inscription.where({ sessionId: 's2', statut }).all();
    expect(await compter('active')).toHaveLength(5);
    expect(await compter('en_attente')).toHaveLength(1);
  });
});
