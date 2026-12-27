#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/6e221c815cc4b1b5d6e7f821baef53ced4a16ce37b81eb0b834a7fc270e13a79/contract';
import endContract from '../../snapshots/6e221c815cc4b1b5d6e7f821baef53ced4a16ce37b81eb0b834a7fc270e13a79/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e508c806ffac40dc463338707767bdc5bcc51e8c7b22c56422ddba935c0c1c51/contract';
import startContract from '../../snapshots/e508c806ffac40dc463338707767bdc5bcc51e8c7b22c56422ddba935c0c1c51/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createExtension({ schema: 'public', extension: 'vector' }),
      this.createTable({
        schema: 'public',
        table: 'passage',
        columns: [
          col('ancre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('audience', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('document_id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('modele', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('rang', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('rubrique', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('texte', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('titre', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('vecteur', 'vector(768)', {
            notNull: true,
            codecRef: { codecId: 'pg/vector@1', typeParams: { length: 768 } },
          }),
        ],
        constraints: [
          primaryKey(['document_id', 'ancre']),
          checkExpression('passage_audience_check_4b3bd80f', sql`"audience" IN ('tous', 'equipe')`),
        ],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
