#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/57ce3183dc1e0519f2cb95295a19d55fec017039b0c36c62a162bbad142b500b/contract';
import startContract from '../../snapshots/57ce3183dc1e0519f2cb95295a19d55fec017039b0c36c62a162bbad142b500b/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/63f0abcb60f445e227ed384a5bd1c14a9489d7bd6afdee43e9e6f69f2075b4fb/contract';
import endContract from '../../snapshots/63f0abcb60f445e227ed384a5bd1c14a9489d7bd6afdee43e9e6f69f2075b4fb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropCheckConstraint({
        schema: 'public',
        table: 'inscription',
        constraint: 'inscription_statut_check_7091b2d0',
      }),
      this.dropIndex({
        schema: 'public',
        table: 'inscription',
        index: 'inscription_active_unique_b0971264',
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'inscription',
        constraint: 'inscription_statut_check_edd8253a',
        expression: sql`"statut" IN ('active', 'en_attente', 'annulee')`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'inscription',
        index: 'inscription_en_cours_unique_9e260fb0',
        columns: ['session_id', 'apprenant_id'],
        extras: { where: sql`statut <> 'annulee'`, unique: true },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
