#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/78557709d3a7b66064b9581c7f1c1499d0b9a66b1d58611080ee640833c255a7/contract';
import endContract from '../../snapshots/78557709d3a7b66064b9581c7f1c1499d0b9a66b1d58611080ee640833c255a7/contract.json' with { type: 'json' };
import {
  Migration,
  MigrationCLI,
  checkExpression,
  col,
  fn,
  lit,
  primaryKey,
  sql,
} from '@prisma/orm-postgres/migration';

export default class M extends Migration<never, End> {
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createSchema({ schema: 'public' }),
      this.createTable({
        schema: 'public',
        table: 'competence',
        columns: [
          col('id', 'text', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('libelle', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'competence_acquise',
        columns: [
          col('apprenant_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('competence_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('formateur_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('session_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('validee_le', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
        ],
        constraints: [primaryKey(['apprenant_id', 'competence_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'competence_visee',
        columns: [
          col('competence_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('formation_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [primaryKey(['formation_id', 'competence_id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'formation',
        columns: [
          col('domaine', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('duree_heures', 'int4', {
            notNull: true,
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('id', 'text', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('presentation', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('titre', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('duree_positive_505db74e', sql`duree_heures > 0`),
          checkExpression(
            'formation_domaine_check_eebf91af',
            sql`"domaine" IN ('conception', 'developpement', 'donnees', 'reseaux')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'inscription',
        columns: [
          col('annulee_le', 'date', {
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('apprenant_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('inscrite_le', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: {
              codecId: 'pg/timestamptz-date@1',
              typeParams: { precision: 3 },
            },
          }),
          col('session_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('statut', 'text', {
            notNull: true,
            default: lit('active'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'date_si_annulee_8af1ffd4',
            sql`(statut = 'annulee') = (annulee_le IS NOT NULL)`,
          ),
          checkExpression(
            'inscription_statut_check_7091b2d0',
            sql`"statut" IN ('active', 'annulee')`,
          ),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'session',
        columns: [
          col('capacite', 'int4', {
            notNull: true,
            codecRef: { codecId: 'pg/int4@1' },
          }),
          col('debut', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('fin', 'date', {
            notNull: true,
            codecRef: { codecId: 'pg/date-string@1' },
          }),
          col('formateur_id', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('formation_id', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression('capacite_minimale_ec7647cc', sql`capacite >= 1`),
          checkExpression('dates_dans_l_ordre_a3cfdd14', sql`fin >= debut`),
        ],
      }),
      this.createTable({
        schema: 'public',
        table: 'utilisateur',
        columns: [
          col('courriel', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('id', 'text', {
            notNull: true,
            default: fn(sql`gen_random_uuid()`),
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('nom', 'text', {
            notNull: true,
            codecRef: { codecId: 'pg/text@1' },
          }),
          col('role', 'text', {
            notNull: true,
            default: lit('apprenant'),
            codecRef: { codecId: 'pg/text@1' },
          }),
        ],
        constraints: [
          primaryKey(['id']),
          checkExpression(
            'courriel_minuscule_5e4deb23',
            sql`courriel = lower(courriel)`,
          ),
          checkExpression(
            'utilisateur_role_check_64da78da',
            sql`"role" IN ('apprenant', 'formateur', 'responsable', 'administrateur')`,
          ),
        ],
      }),
      this.addUnique({
        schema: 'public',
        table: 'competence',
        constraint: 'competence_libelle_key',
        columns: ['libelle'],
      }),
      this.addUnique({
        schema: 'public',
        table: 'utilisateur',
        constraint: 'utilisateur_courriel_key',
        columns: ['courriel'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'competence_acquise',
        index: 'competence_acquise_apprenant_id_idx_9c01fe8c',
        columns: ['apprenant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'competence_acquise',
        index: 'competence_acquise_competence_id_idx_22ac137e',
        columns: ['competence_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'competence_acquise',
        index: 'competence_acquise_formateur_id_idx_4151ed11',
        columns: ['formateur_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'competence_acquise',
        index: 'competence_acquise_session_id_idx_00ba47bf',
        columns: ['session_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'competence_visee',
        index: 'competence_visee_competence_id_idx_22ac137e',
        columns: ['competence_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'competence_visee',
        index: 'competence_visee_formation_id_idx_322aa5ab',
        columns: ['formation_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inscription',
        index: 'inscription_active_unique_b0971264',
        columns: ['session_id', 'apprenant_id'],
        extras: { where: sql`statut = 'active'`, unique: true },
      }),
      this.createIndex({
        schema: 'public',
        table: 'inscription',
        index: 'inscription_apprenant_id_idx_9c01fe8c',
        columns: ['apprenant_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'inscription',
        index: 'inscription_session_id_idx_00ba47bf',
        columns: ['session_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'session',
        index: 'session_formateur_id_idx_4151ed11',
        columns: ['formateur_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'session',
        index: 'session_formation_id_idx_322aa5ab',
        columns: ['formation_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'competence_acquise',
        foreignKey: {
          name: 'competence_acquise_apprenant_id_fkey',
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
        table: 'competence_acquise',
        foreignKey: {
          name: 'competence_acquise_competence_id_fkey',
          columns: ['competence_id'],
          references: {
            schema: 'public',
            table: 'competence',
            columns: ['id'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'competence_acquise',
        foreignKey: {
          name: 'competence_acquise_formateur_id_fkey',
          columns: ['formateur_id'],
          references: {
            schema: 'public',
            table: 'utilisateur',
            columns: ['id'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'competence_acquise',
        foreignKey: {
          name: 'competence_acquise_session_id_fkey',
          columns: ['session_id'],
          references: { schema: 'public', table: 'session', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'competence_visee',
        foreignKey: {
          name: 'competence_visee_competence_id_fkey',
          columns: ['competence_id'],
          references: {
            schema: 'public',
            table: 'competence',
            columns: ['id'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'competence_visee',
        foreignKey: {
          name: 'competence_visee_formation_id_fkey',
          columns: ['formation_id'],
          references: { schema: 'public', table: 'formation', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'inscription',
        foreignKey: {
          name: 'inscription_apprenant_id_fkey',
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
        table: 'inscription',
        foreignKey: {
          name: 'inscription_session_id_fkey',
          columns: ['session_id'],
          references: { schema: 'public', table: 'session', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'session',
        foreignKey: {
          name: 'session_formateur_id_fkey',
          columns: ['formateur_id'],
          references: {
            schema: 'public',
            table: 'utilisateur',
            columns: ['id'],
          },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'session',
        foreignKey: {
          name: 'session_formation_id_fkey',
          columns: ['formation_id'],
          references: { schema: 'public', table: 'formation', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
