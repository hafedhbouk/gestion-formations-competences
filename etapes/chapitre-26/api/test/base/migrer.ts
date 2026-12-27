import { execFileSync } from 'node:child_process';
import { ADRESSE } from './adresse.js';

// Les essais partent du schéma que produisent les vraies migrations.
export default function migrer(): void {
  execFileSync('npx', ['prisma', 'db', 'migrate', '--db', ADRESSE], {
    stdio: 'pipe',
  });
}
