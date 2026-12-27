import type { ClientBase } from '../prisma/client.js';

// Efface tout. L'appelant s'assure que la base est réservée aux essais.
export async function vider(base: ClientBase): Promise<void> {
  await base.execute(
    base.raw.sql`TRUNCATE utilisateur, formation, competence CASCADE`
      .affectedCount()
      .build(),
  );
}
