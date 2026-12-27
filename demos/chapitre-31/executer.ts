import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ICI = import.meta.dirname;

export const extraireCode = (reponse: string) =>
  /```\w*\n(.*?)```/s.exec(reponse)?.[1] ?? reponse;

// Du code que personne n'a relu : il ne reçoit que le droit de lire.
export function executer(code: string, tache: string): boolean[] {
  const dossier = mkdtempSync(join(tmpdir(), 'proposition-'));
  const fichier = join(dossier, 'proposition.ts');
  writeFileSync(fichier, code);
  const { status, stdout } = spawnSync(
    process.execPath,
    [
      '--permission',
      `--allow-fs-read=${ICI}`,
      `--allow-fs-read=${dossier}`,
      join(ICI, 'verifier.ts'),
      tache,
      fichier,
    ],
    // Un autre fuseau que le nôtre révèle les dates décalées d'un jour.
    { encoding: 'utf8', timeout: 5_000, env: { TZ: 'America/New_York' } },
  );
  rmSync(dossier, { recursive: true });
  return status === 0 ? JSON.parse(stdout.trim().split('\n').at(-1)!) : [];
}
