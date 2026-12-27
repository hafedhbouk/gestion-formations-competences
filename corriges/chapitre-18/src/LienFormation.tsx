import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router';
import type { Formation } from '../../../etapes/chapitre-18/interface/src/formations/formation.ts';
import { requeteFormation } from '../../../etapes/chapitre-18/interface/src/formations/requetes.ts';

export function LienFormation({ id, titre }: Pick<Formation, 'id' | 'titre'>) {
  const client = useQueryClient();

  // Un échec est ignoré : la page de destination demandera de nouveau.
  const preparer = () => {
    client.query(requeteFormation(id)).catch(() => {});
  };

  return (
    <Link to={`/formations/${id}`} onMouseEnter={preparer} onFocus={preparer}>
      {titre}
    </Link>
  );
}
