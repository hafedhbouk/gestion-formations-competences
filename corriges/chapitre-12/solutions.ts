import type {
  Domaine, Formation,
} from '../../etapes/chapitre-12/catalogue/src/formations/formation.ts';
import type {
  DepotInscriptions,
} from '../../etapes/chapitre-12/catalogue/src/inscriptions/depot-inscriptions.ts';
import type {
  Inscription, InscriptionActive,
} from '../../etapes/chapitre-12/catalogue/src/inscriptions/inscription.ts';
import type {
  Notificateur,
} from '../../etapes/chapitre-12/catalogue/src/inscriptions/notificateur.ts';

// Exercice 1
export class PlanDeFormation {
  readonly maximum: number;
  readonly #formations = new Map<string, Formation>();

  constructor(maximum: number) {
    if (maximum <= 0) throw new RangeError('Le maximum doit être positif.');
    this.maximum = maximum;
  }

  get heures(): number {
    let total = 0;
    for (const f of this.#formations.values()) total += f.dureeHeures;
    return total;
  }

  get formations(): Formation[] {
    return [...this.#formations.values()].map((f) => ({ ...f }));
  }

  ajouter(formation: Formation): boolean {
    if (this.#formations.has(formation.id)) return false;
    if (this.heures + formation.dureeHeures > this.maximum) return false;
    this.#formations.set(formation.id, { ...formation });
    return true;
  }
}

// Exercice 2
export type LigneCatalogue = Pick<Formation, 'id' | 'titre'>;
export type CriteresFormation = Partial<Pick<Formation, 'domaine'>>;
export type NombreParDomaine = Record<Domaine, number>;

// Exercice 3
export type Page<T> = {
  elements: T[];
  numero: number;
  pages: number;
  total: number;
};

export function paginer<T>(
  liste: readonly T[],
  numero: number,
  taille: number,
): Page<T> {
  const pages = Math.max(1, Math.ceil(liste.length / taille));
  const courant = Math.min(Math.max(1, numero), pages);
  const debut = (courant - 1) * taille;
  return {
    elements: liste.slice(debut, debut + taille),
    numero: courant,
    pages,
    total: liste.length,
  };
}

// Exercice 4
export function trierPar<T, C extends keyof T>(
  liste: readonly T[],
  cle: C,
): T[] {
  return liste.toSorted((a, b) => {
    const x = a[cle];
    const y = b[cle];
    if (typeof x === 'string' && typeof y === 'string') {
      return x.localeCompare(y);
    }
    if (x < y) return -1;
    return x > y ? 1 : 0;
  });
}

// Exercice 5
export class NotificateurMemoire implements Notificateur {
  readonly #messages: string[] = [];

  get messages(): readonly string[] {
    return [...this.#messages];
  }

  confirmer({ apprenantId, sessionId }: InscriptionActive): void {
    this.#messages.push(`${apprenantId} : ${sessionId}`);
  }
}

export class NotificateurMultiple implements Notificateur {
  readonly #cibles: readonly Notificateur[];

  constructor(cibles: readonly Notificateur[]) {
    this.#cibles = cibles;
  }

  confirmer(inscription: InscriptionActive): void {
    for (const cible of this.#cibles) cible.confirmer(inscription);
  }
}

// Exercice 6
export class DepotInscriptionsHistorise implements DepotInscriptions {
  readonly #depot: DepotInscriptions;
  readonly #versions: Inscription[] = [];

  constructor(depot: DepotInscriptions) {
    this.#depot = depot;
  }

  lister(): Inscription[] {
    return this.#depot.lister();
  }

  trouver(id: string): Inscription | undefined {
    return this.#depot.trouver(id);
  }

  listerPourSession(sessionId: string): Inscription[] {
    return this.#depot.listerPourSession(sessionId);
  }

  enregistrer(inscription: Inscription): void {
    this.#depot.enregistrer(inscription);
    this.#versions.push({ ...inscription });
  }

  historique(id: string): Inscription[] {
    return this.#versions.filter((v) => v.id === id).map((v) => ({ ...v }));
  }
}
