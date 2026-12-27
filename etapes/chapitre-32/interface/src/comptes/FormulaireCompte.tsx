import { schemaNouveauCompte } from '@centre/contrats/compte';
import { Champ } from '../composants/Champ.tsx';
import { EtatEnvoi } from '../formulaires/EtatEnvoi.tsx';
import { useFormulaire } from '../formulaires/useFormulaire.ts';
import { creerCompte } from './requetes.ts';

export function FormulaireCompte() {
  const { erreurs, envoi, soumettre } = useFormulaire(
    schemaNouveauCompte,
    creerCompte,
  );

  return (
    <form noValidate onSubmit={(e) => void soumettre(e)} className="carte">
      <Champ
        libelle="Prénom et nom"
        name="nom"
        autoComplete="name"
        required
        erreurs={erreurs.nom}
      />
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
        autoComplete="new-password"
        required
        aide="Au moins 15 caractères. Une phrase convient très bien."
        erreurs={erreurs.motDePasse}
      />
      <EtatEnvoi envoi={envoi}>Créer mon compte</EtatEnvoi>
    </form>
  );
}
