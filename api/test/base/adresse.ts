export const ADRESSE =
  process.env['BASE_ESSAIS'] ??
  'postgres://postgres@localhost:5432/centre_essais';

// Ces essais vident les tables : le nom de la base sert de garde-fou.
if (!new URL(ADRESSE).pathname.endsWith('_essais')) {
  throw new Error('Le nom de la base doit se terminer par _essais.');
}
