import type { Evenement } from '@centre/contrats/competence';
import { useEffect, useRef, useState } from 'react';
import { expliquerErreur } from '../api/erreurs.ts';
import { suivreProposition } from './visees.ts';

type Donnees<N> = Extract<Evenement, { nom: N }>['donnees'];
type Fin = Donnees<'fin'>;
type Proposition = Donnees<'competence'>;

export type EtatProposition =
  | { etape: 'pret' }
  | { etape: 'attente' }
  | { etape: 'fini'; fin: Fin; nombre: number }
  | { etape: 'erreur'; message: string };

export function useProposition(
  formationId: string,
  recevoir: (proposition: Proposition) => void,
) {
  const [etat, setEtat] = useState<EtatProposition>({ etape: 'pret' });
  const abandon = useRef<AbortController>(null);

  // Quitter la page interrompt aussi le modèle.
  useEffect(() => () => abandon.current?.abort(), []);

  async function demander() {
    const controleur = new AbortController();
    abandon.current = controleur;
    setEtat({ etape: 'attente' });
    let nombre = 0;
    try {
      const suite = suivreProposition(formationId, controleur.signal);
      for await (const evenement of suite) {
        if (evenement.nom === 'competence') {
          nombre += 1;
          recevoir(evenement.donnees);
        } else {
          setEtat({ etape: 'fini', fin: evenement.donnees, nombre });
        }
      }
    } catch (erreur) {
      if (controleur.signal.aborted) return;
      setEtat({ etape: 'erreur', message: expliquerErreur(erreur) });
    }
  }

  function arreter() {
    abandon.current?.abort();
    setEtat({ etape: 'pret' });
  }

  return { etat, demander, arreter };
}
