import { argon2, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const calculer = promisify(argon2);

// Réglage minimal conseillé par l'OWASP pour Argon2id.
const REGLAGE = { memory: 19_456, passes: 2, parallelism: 1 };
const ENTETE = '$argon2id$v=19$m=19456,t=2,p=1$';

const deriver = (motDePasse: string, sel: Buffer) =>
  calculer('argon2id', {
    message: motDePasse.normalize('NFC'),
    nonce: sel,
    tagLength: 32,
    ...REGLAGE,
  });

export async function hacher(motDePasse: string): Promise<string> {
  const sel = randomBytes(16);
  const cle = await deriver(motDePasse, sel);
  return `${ENTETE}${sel.toString('base64url')}$${cle.toString('base64url')}`;
}

export async function verifier(
  motDePasse: string,
  empreinte: string,
): Promise<boolean> {
  if (!empreinte.startsWith(ENTETE)) return false;
  const [sel, attendue] = empreinte
    .slice(ENTETE.length)
    .split('$')
    .map((partie) => Buffer.from(partie, 'base64url'));
  if (!sel || !attendue) return false;
  const cle = await deriver(motDePasse, sel);
  return cle.length === attendue.length && timingSafeEqual(cle, attendue);
}
