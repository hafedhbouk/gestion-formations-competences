import type { ClientApi } from '../client/client-api.ts';
import { expliquerRefus } from '../client/refus.ts';
import { trouver } from './elements.ts';
import { creerLigne } from './vue-sessions.ts';

export type ClientPage = Pick<
  ClientApi,
  'listerFormations' | 'listerSessions' | 'inscrire'
>;

export async function demarrer(
  page: ParentNode,
  client: ClientPage,
  apprenantId: string,
): Promise<void> {
  const message = trouver(page, '#message', HTMLElement);
  const liste = trouver(page, '#sessions', HTMLUListElement);
  const modele = trouver(page, '#modele-session', HTMLTemplateElement);

  async function inscrire(bouton: HTMLButtonElement): Promise<void> {
    const { sessionId } = bouton.dataset;
    if (sessionId === undefined) return;
    bouton.disabled = true;
    try {
      const resultat = await client.inscrire(sessionId, apprenantId);
      message.textContent = resultat.ok
        ? 'Votre inscription est enregistrée.'
        : expliquerRefus(resultat.erreur);
      if (resultat.ok) bouton.textContent = 'Inscrit';
      bouton.disabled = resultat.ok;
    } catch {
      message.textContent = 'La demande a échoué. Réessayez plus tard.';
      bouton.disabled = false;
    }
  }

  liste.addEventListener('click', (evenement) => {
    if (!(evenement.target instanceof Element)) return;
    const bouton = evenement.target.closest('button');
    if (bouton !== null) void inscrire(bouton);
  });

  try {
    const formations = await client.listerFormations();
    const lignes = await Promise.all(
      formations.map(async (formation) => {
        const sessions = await client.listerSessions(formation.id);
        return sessions.map((s) => creerLigne(modele, formation, s));
      }),
    );
    liste.replaceChildren(...lignes.flat());
    message.textContent = `Sessions proposées : ${liste.children.length}`;
  } catch {
    message.textContent = 'Les sessions sont indisponibles pour le moment.';
  }
}
