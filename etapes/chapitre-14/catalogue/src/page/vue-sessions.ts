import type { Formation } from '../formations/formation.ts';
import type { Session } from '../sessions/session.ts';
import { trouver } from './elements.ts';

const FORMAT_DATE = new Intl.DateTimeFormat('fr-FR', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function creerLigne(
  modele: HTMLTemplateElement,
  formation: Formation,
  session: Session,
): DocumentFragment {
  const ligne = document.importNode(modele.content, true);
  const titre = trouver(ligne, 'h2', HTMLHeadingElement);
  const date = trouver(ligne, 'p', HTMLParagraphElement);
  const bouton = trouver(ligne, 'button', HTMLButtonElement);

  titre.textContent = formation.titre;
  date.textContent = FORMAT_DATE.format(new Date(session.debut));

  titre.id = `titre-${session.id}`;
  date.id = `date-${session.id}`;
  bouton.id = `bouton-${session.id}`;
  bouton.setAttribute('aria-labelledby', `${bouton.id} ${titre.id} ${date.id}`);
  bouton.dataset['sessionId'] = session.id;
  return ligne;
}
