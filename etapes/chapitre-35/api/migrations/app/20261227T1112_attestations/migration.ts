#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/63f0abcb60f445e227ed384a5bd1c14a9489d7bd6afdee43e9e6f69f2075b4fb/contract';
import startContract from '../../snapshots/63f0abcb60f445e227ed384a5bd1c14a9489d7bd6afdee43e9e6f69f2075b4fb/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e508c806ffac40dc463338707767bdc5bcc51e8c7b22c56422ddba935c0c1c51/contract';
import endContract from '../../snapshots/e508c806ffac40dc463338707767bdc5bcc51e8c7b22c56422ddba935c0c1c51/contract.json' with { type: 'json' };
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
        table: 'attestation',
        columns: [
          col('apprenant_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('code', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('debut', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('emise_le', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('fin', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('formation', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('nom', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('session_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['code'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'ligne_attestation',
        columns: [
          col('code', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('competence_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('formateur', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('libelle', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('validee_le', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
        ],
        constraints: [primaryKey(['code', 'competence_id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'attestation',
        index: 'attestation_apprenant_id_idx_9c01fe8c',
        columns: ['apprenant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'attestation',
        index: 'attestation_session_id_apprenant_id_idx_02ca4541',
        columns: ['session_id', 'apprenant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'attestation',
        index: 'attestation_session_id_idx_00ba47bf',
        columns: ['session_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ligne_attestation',
        index: 'ligne_attestation_code_idx_8e43b86b',
        columns: ['code'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'ligne_attestation',
        index: 'ligne_attestation_competence_id_idx_22ac137e',
        columns: ['competence_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'attestation',
        foreignKey: {
          name: 'attestation_apprenant_id_fkey',
          columns: ['apprenant_id'],
          references: {
            schema: 'public',
            table: 'utilisateur',
            columns: ['id'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'attestation',
        foreignKey: {
          name: 'attestation_session_id_fkey',
          columns: ['session_id'],
          references: { schema: 'public', table: 'session', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ligne_attestation',
        foreignKey: {
          name: 'ligne_attestation_code_fkey',
          columns: ['code'],
          references: {
            schema: 'public',
            table: 'attestation',
            columns: ['code'],
          },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'ligne_attestation',
        foreignKey: {
          name: 'ligne_attestation_competence_id_fkey',
          columns: ['competence_id'],
          references: {
            schema: 'public',
            table: 'competence',
            columns: ['id'],
          },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
