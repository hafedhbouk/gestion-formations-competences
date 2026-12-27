import type { Role } from '@centre/contrats/compte';

export const LIBELLES_ROLES: Record<Role, string> = {
  apprenant: 'apprenant',
  formateur: 'formateur',
  responsable: 'responsable de formation',
  administrateur: 'administrateur',
};
