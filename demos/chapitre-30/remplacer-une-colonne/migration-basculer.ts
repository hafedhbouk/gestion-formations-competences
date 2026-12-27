#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/0e716adb7da891765e3814df6bacff8505f76a3d9c147698552ba6861ab0da1d/contract';
import startContract from '../../snapshots/0e716adb7da891765e3814df6bacff8505f76a3d9c147698552ba6861ab0da1d/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/93347ea00ef25570a602b98a0f12ca067760373f2788d9b8ae15099848e3cd2b/contract';
import endContract from '../../snapshots/93347ea00ef25570a602b98a0f12ca067760373f2788d9b8ae15099848e3cd2b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';

const { sql: db } = postgres({ contract: contractFromJson<End>(endContract) });

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropNotNull({
        schema: 'public',
        table: 'formation',
        column: 'presentation',
      }),
      // Les lignes écrites avant que l'API ne remplisse les deux colonnes.
      this.dataTransform(this.endContract, 'copier-presentation', {
        check: () =>
          db.public.formation
            .select('id')
            .where((f, fns) => fns.eq(f.description, null))
            .limit(1),
        run: () =>
          db.public.formation
            .update((f) => ({ description: f.presentation }))
            .where((f, fns) => fns.eq(f.description, null)),
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
