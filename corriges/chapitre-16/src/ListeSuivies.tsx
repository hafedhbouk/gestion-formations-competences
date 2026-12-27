import { useRef, useState } from 'react';

type Element = { id: string; titre: string };

export function ListeSuivies({ initiales }: { initiales: Element[] }) {
  const [suivies, setSuivies] = useState(initiales);
  const boutons = useRef(new Map<string, HTMLButtonElement>());
  const titre = useRef<HTMLHeadingElement>(null);

  function retirer(id: string) {
    const position = suivies.findIndex((s) => s.id === id);
    const voisine = suivies[position + 1] ?? suivies[position - 1];
    const cible = voisine ? boutons.current.get(voisine.id) : titre.current;
    cible?.focus();
    setSuivies(suivies.filter((s) => s.id !== id));
  }

  return (
    <section>
      <h2 ref={titre} tabIndex={-1}>
        Formations suivies
      </h2>
      <ul>
        {suivies.map((s) => (
          <li key={s.id}>
            {s.titre}{' '}
            <button
              type="button"
              ref={(bouton) => {
                if (bouton === null) return;
                boutons.current.set(s.id, bouton);
                return () => {
                  boutons.current.delete(s.id);
                };
              }}
              onClick={() => retirer(s.id)}
            >
              Ne plus suivre {s.titre}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
