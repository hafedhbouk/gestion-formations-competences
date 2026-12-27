import { useParams } from 'react-router';

// La route garantit le paramètre ; TypeScript ne peut pas le savoir.
export function useFormationId(): string {
  const { formationId } = useParams();
  if (formationId === undefined) throw new Error('Paramètre absent');
  return formationId;
}
