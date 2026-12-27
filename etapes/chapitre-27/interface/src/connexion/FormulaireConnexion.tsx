import { schemaConnexion } from '@centre/contrats/compte';
import { seConnecter } from '../api/acces.ts';
import { Champ } from '../composants/Champ.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { useFormulaire } from '../formulaires/useFormulaire.ts';

export function FormulaireConnexion() {
  const { erreurs, envoi, soumettre } = useFormulaire(
    schemaConnexion,
    async (identifiants) => {
      await seConnecter(identifiants);
      return 'Vous êtes connecté.';
    },
  );

  return (
    <form noValidate onSubmit={(e) => void soumettre(e)} className="carte">
      <Champ
        libelle="Adresse électronique"
        name="courriel"
        type="email"
        autoComplete="username"
        required
        erreurs={erreurs.courriel}
      />
      <Champ
        libelle="Mot de passe"
        name="motDePasse"
        type="password"
        autoComplete="current-password"
        required
        erreurs={erreurs.motDePasse}
      />
      <EtatEnvoi envoi={envoi}>Se connecter</EtatEnvoi>
    </form>
  );
}
