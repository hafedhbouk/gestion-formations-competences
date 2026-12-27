import type { Inscription } from '../inscriptions/inscription.ts';
import { placesRestantes } from '../inscriptions/regles.ts';
import type { Session } from '../sessions/session.ts';
import type { Domaine, Formation } from './formation.ts';

export type Resume = {
  titre: string;
  debut: string;
  places: number;
};

export function prochaineSession(
  formation: Formation,
  sessions: readonly Session[],
  inscriptions: readonly Inscription[],
  jour: string,
): Session | undefined {
  return sessions
    .filter((session) => session.formationId === formation.id)
    .filter((session) => session.debut > jour)
    .filter((session) => placesRestantes(session, inscriptions) > 0)
    .toSorted((a, b) => a.debut.localeCompare(b.debut))
    .at(0);
}

export function resumer(
  formations: readonly Formation[],
  sessions: readonly Session[],
  inscriptions: readonly Inscription[],
  jour: string,
): Resume[] {
  return formations
    .flatMap((formation) => {
      const s = prochaineSession(formation, sessions, inscriptions, jour);
      if (s === undefined) return [];
      const places = placesRestantes(s, inscriptions);
      return [{ titre: formation.titre, debut: s.debut, places }];
    })
    .toSorted((a, b) => a.debut.localeCompare(b.debut));
}

export function heuresParDomaine(
  formations: readonly Formation[],
): Map<Domaine, number> {
  const totaux = new Map<Domaine, number>();
  for (const { domaine, dureeHeures } of formations) {
    totaux.set(domaine, (totaux.get(domaine) ?? 0) + dureeHeures);
  }
  return totaux;
}
