import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { FORMATIONS } from '../../../etapes/chapitre-15/interface/src/formations/donnees.ts';
import { Avis } from './Avis.tsx';
import { EtatSession } from './EtatSession.tsx';
import { PageAccueil } from './PageAccueil.tsx';
import { PageSessions } from './PageSessions.tsx';
import { PlacesRestantes } from './PlacesRestantes.tsx';

const html = (element: ReactNode) => renderToStaticMarkup(element);

describe('corrigés du chapitre 15', () => {
  it('1. convertit le HTML', () => {
    expect(html(<Avis />)).toContain('<label for="commentaire"');
    expect(html(<Avis />)).toContain('style="margin-top:4px"');
  });

  it.each([
    [0, 'Complète'],
    [1, '1 place<'],
    [5, '5 places<'],
  ])('2. affiche %i place(s)', (places, attendu) => {
    expect(html(<PlacesRestantes places={places} />)).toContain(attendu);
  });

  it('3. respecte la hiérarchie des titres', () => {
    const page = html(<PageAccueil prochaines={FORMATIONS.slice(0, 2)} />);
    expect(page.match(/<h[1-6]/g)).toEqual(['<h1', '<h2', '<h3', '<h3']);
  });

  it('4. montre le motif d’une annulation', () => {
    const etat = <EtatSession etat="annulee" motif="salle fermée" />;
    expect(html(etat)).toContain('Annulée : salle fermée');
  });

  it('5. calcule les totaux', () => {
    const page = html(
      <PageSessions
        sessions={[
          {
            id: 's1',
            formation: 'SQL',
            debut: '15 mars 2027',
            formateur: 'Karim',
            inscrits: 12,
            capacite: 12,
          },
          {
            id: 's2',
            formation: 'Git',
            debut: '3 mai 2027',
            formateur: 'Inès',
            inscrits: 7,
            capacite: 12,
          },
        ]}
      />,
    );
    expect(page).toContain(
      'Places restantes</dt><dd class="text-3xl font-bold">5<',
    );
    expect(page.match(/<tr>/g)).toHaveLength(3);
  });
});
