export type Paquet = {
  creeLe: string;
  versionDu: string;
  licence?: string;
  script: boolean;
};

const JOUR = 86_400_000;
const age = (instant: string, maintenant: Date) =>
  (maintenant.getTime() - Date.parse(instant)) / JOUR;

export function juger(
  paquet: Paquet | undefined,
  licencesAdmises: string[],
  maintenant: Date,
): string[] {
  if (!paquet) return ['absent du registre'];
  const alertes: string[] = [];
  if (age(paquet.creeLe, maintenant) < 90) alertes.push('paquet récent');
  if (age(paquet.versionDu, maintenant) < 7) alertes.push('version récente');
  if (age(paquet.versionDu, maintenant) > 730) alertes.push('sans mise à jour');
  if (!paquet.licence || !licencesAdmises.includes(paquet.licence)) {
    alertes.push('licence à examiner');
  }
  if (paquet.script) alertes.push("script à l'installation");
  return alertes;
}
