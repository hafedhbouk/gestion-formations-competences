import { type Compte, schemaRole } from '@centre/contrats/compte';
import { expliquerErreur } from '../api/erreurs.ts';
import { useAttribuerRole } from './requetes.ts';
import { LIBELLES_ROLES } from './roles.ts';

type Props = {
  compte: Compte;
  estMoi: boolean;
};

export function LigneCompte({ compte, estMoi }: Props) {
  const { id, nom, courriel, role } = compte;
  const { mutate, isPending, error, variables } = useAttribuerRole(id);

  return (
    <tr>
      <th scope="row">{nom}</th>
      <td className="wrap-anywhere">{courriel}</td>
      <td>
        <select
          aria-label={`Rôle de ${nom}`}
          className="champ"
          value={isPending ? variables.role : role}
          disabled={estMoi}
          onChange={(e) => mutate({ role: schemaRole.parse(e.target.value) })}
        >
          {Object.entries(LIBELLES_ROLES).map(([valeur, libelle]) => (
            <option key={valeur} value={valeur}>
              {libelle}
            </option>
          ))}
        </select>
        <p role="alert" className="erreur">
          {error && expliquerErreur(error)}
        </p>
      </td>
    </tr>
  );
}
