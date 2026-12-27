#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/78557709d3a7b66064b9581c7f1c1499d0b9a66b1d58611080ee640833c255a7/contract';
import startContract from '../../snapshots/78557709d3a7b66064b9581c7f1c1499d0b9a66b1d58611080ee640833c255a7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d11c37eaf78996f74abd9b68a5a5f7f508c0433b5897818773d74a002ece80a0/contract';
import endContract from '../../snapshots/d11c37eaf78996f74abd9b68a5a5f7f508c0433b5897818773d74a002ece80a0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'formation',
        constraint: 'formation_titre_key',
        columns: ['titre'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
