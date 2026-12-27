// PostgreSQL attribue le code 23505 à la violation d'une unicité.
export function violeUnicite(erreur: unknown, table: string): boolean {
  if (!(erreur instanceof Error)) return false;
  if ('sqlState' in erreur && erreur.sqlState === '23505') {
    return 'table' in erreur && erreur.table === table;
  }
  return violeUnicite(erreur.cause, table);
}
