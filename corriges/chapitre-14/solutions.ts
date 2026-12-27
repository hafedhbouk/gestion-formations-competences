import type { Depot } from '../../etapes/chapitre-14/catalogue/src/commun/depot.ts';
import type { InscriptionActive } from '../../etapes/chapitre-14/catalogue/src/inscriptions/inscription.ts';
import type { Notificateur } from '../../etapes/chapitre-14/catalogue/src/inscriptions/notificateur.ts';

// Exercice 2
export function joursDeSession(debut: string, fin: string): number {
  const ecart = Date.parse(fin) - Date.parse(debut);
  return ecart / 86_400_000 + 1;
}

// Exercice 3
export type Presence = { jour: string; present: boolean; justifiee?: boolean };

export function tauxAssiduite(
  presences: readonly Presence[],
): number | undefined {
  const comptees = presences.filter((p) => p.present || p.justifiee !== true);
  if (comptees.length === 0) return undefined;
  const presents = comptees.filter((p) => p.present);
  return Math.round((presents.length / comptees.length) * 100);
}

export function afficherTaux(taux: number | undefined): string {
  return taux === undefined ? '-' : `${taux} %`;
}

// Exercice 4
const simplifier = (texte: string): string =>
  texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

export function filtrer(
  champ: HTMLInputElement,
  liste: HTMLUListElement,
  message: HTMLElement,
): void {
  champ.addEventListener('input', () => {
    const recherche = simplifier(champ.value.trim());
    let visibles = 0;
    for (const ligne of liste.querySelectorAll('li')) {
      const titre = ligne.querySelector('h2')?.textContent ?? '';
      ligne.hidden = !simplifier(titre).includes(recherche);
      if (!ligne.hidden) visibles += 1;
    }
    message.textContent = `Sessions affichées : ${visibles}`;
  });
}

// Exercice 5
export type MessageEnAttente = { id: string; inscription: InscriptionActive };

export class NotificateurFiable implements Notificateur {
  readonly #messagerie: Notificateur;
  readonly #enAttente: Depot<MessageEnAttente>;

  constructor(messagerie: Notificateur, enAttente: Depot<MessageEnAttente>) {
    this.#messagerie = messagerie;
    this.#enAttente = enAttente;
  }

  async confirmer(inscription: InscriptionActive): Promise<void> {
    try {
      await this.#messagerie.confirmer(inscription);
    } catch {
      await this.#enAttente.enregistrer({ id: inscription.id, inscription });
    }
  }
}
