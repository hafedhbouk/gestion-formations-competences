import pgvector from '@prisma/orm-extension-pgvector/runtime';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };
import { journalSql } from './journal-sql.js';

const contract = contractFromJson<Contract>(contractJson);

export function creerClient(url: string, ecrire?: (sql: string) => void) {
  const middleware = ecrire ? [journalSql(ecrire)] : [];
  const extensions = [pgvector];
  return postgres({ contract, url, extensions, middleware });
}

export type ClientBase = ReturnType<typeof creerClient>;
