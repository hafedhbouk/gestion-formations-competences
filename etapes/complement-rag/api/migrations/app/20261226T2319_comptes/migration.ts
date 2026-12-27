#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/57ce3183dc1e0519f2cb95295a19d55fec017039b0c36c62a162bbad142b500b/contract';
import endContract from '../../snapshots/57ce3183dc1e0519f2cb95295a19d55fec017039b0c36c62a162bbad142b500b/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d11c37eaf78996f74abd9b68a5a5f7f508c0433b5897818773d74a002ece80a0/contract';
import startContract from '../../snapshots/d11c37eaf78996f74abd9b68a5a5f7f508c0433b5897818773d74a002ece80a0/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  col,
  primaryKey,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'jeton_renouvellement',
        columns: [
          col('empreinte', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('expire_le', 'timestamptz(3)', {
            notNull: true,
            codecRef: {
              codecId: 'pg/timestamptz-date@1',
              typeParams: { precision: 3 },
            },
          }),
          col('famille', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('utilisateur_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('utilise_le', 'timestamptz(3)', {
            codecRef: {
              codecId: 'pg/timestamptz-date@1',
              typeParams: { precision: 3 },
            },
          }),
        ],
        constraints: [primaryKey(['empreinte'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'mot_de_passe',
        columns: [
          col('empreinte', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('utilisateur_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['utilisateur_id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'jeton_renouvellement',
        index: 'jeton_renouvellement_famille_idx_8161c737',
        columns: ['famille'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'jeton_renouvellement',
        index: 'jeton_renouvellement_utilisateur_id_idx_afedb02c',
        columns: ['utilisateur_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'jeton_renouvellement',
        foreignKey: {
          name: 'jeton_renouvellement_utilisateur_id_fkey',
          columns: ['utilisateur_id'],
          references: {
            schema: 'public',
            table: 'utilisateur',
            columns: ['id'],
          },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'mot_de_passe',
        foreignKey: {
          name: 'mot_de_passe_utilisateur_id_fkey',
          columns: ['utilisateur_id'],
          references: {
            schema: 'public',
            table: 'utilisateur',
            columns: ['id'],
          },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
