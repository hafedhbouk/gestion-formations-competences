// @vitest-environment jsdom
import { readFile } from 'node:fs/promises';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { echec, succes } from '../commun/resultat.ts';
import { type ClientPage, demarrer } from './application.ts';
import { trouver } from './elements.ts';

const TITRE = 'SQL <img src="x" onerror="alert(1)">';

function creerClient(): ClientPage {
  return {
    listerFormations: vi
      .fn<ClientPage['listerFormations']>()
      .mockResolvedValue([
        { id: 'f1', titre: TITRE, domaine: 'donnees', dureeHeures: 14 },
      ]),
    listerSessions: vi.fn<ClientPage['listerSessions']>().mockResolvedValue([
      {
        id: 's3',
        formationId: 'f1',
        debut: '2027-04-12',
        fin: '2027-04-13',
        capacite: 12,
      },
    ]),
    inscrire: vi.fn<ClientPage['inscrire']>().mockResolvedValue(
      succes({
        id: 'i1',
        sessionId: 's3',
        apprenantId: 'a1',
        statut: 'active',
      }),
    ),
  };
}

describe('la page des sessions', () => {
  let client: ClientPage;
  const message = () => trouver(document, '#message', HTMLElement);
  const bouton = () => trouver(document, 'li button', HTMLButtonElement);

  beforeEach(async () => {
    document.documentElement.innerHTML = await readFile('index.html', 'utf8');
    client = creerClient();
  });

  it('affiche un titre comme du texte, jamais comme du HTML', async () => {
    await demarrer(document, client, 'a1');

    const titre = trouver(document, 'li h2', HTMLHeadingElement);
    expect(titre.textContent).toBe(TITRE);
    expect(document.querySelector('li img')).toBeNull();
  });

  it('inscrit la personne et désactive le bouton', async () => {
    await demarrer(document, client, 'a1');

    bouton().click();

    await vi.waitFor(() => {
      expect(message().textContent).toContain('enregistrée');
    });
    expect(client.inscrire).toHaveBeenCalledExactlyOnceWith('s3', 'a1');
    expect(bouton().disabled).toBe(true);
  });

  it('n’envoie qu’une demande pour deux clics rapprochés', async () => {
    await demarrer(document, client, 'a1');

    bouton().click();
    bouton().click();

    await vi.waitFor(() => {
      expect(message().textContent).toContain('enregistrée');
    });
    expect(client.inscrire).toHaveBeenCalledOnce();
  });

  it('explique un refus et permet de recommencer', async () => {
    vi.mocked(client.inscrire).mockResolvedValue(echec('session-complete'));
    await demarrer(document, client, 'a1');

    bouton().click();

    await vi.waitFor(() => {
      expect(message().textContent).toContain('complète');
    });
    expect(bouton().disabled).toBe(false);
  });

  it('annonce une panne au chargement', async () => {
    vi.mocked(client.listerFormations).mockRejectedValue(new Error('panne'));

    await demarrer(document, client, 'a1');

    expect(message().textContent).toContain('indisponibles');
  });
});
