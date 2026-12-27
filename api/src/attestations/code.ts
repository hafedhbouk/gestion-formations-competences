import { ALPHABET } from '@centre/contrats/attestation';
import { randomInt } from 'node:crypto';

// 16 signes parmi 32 : 80 bits, donc rien à deviner.
export const tirerCode = (): string =>
  Array.from({ length: 16 }, (_, i) => {
    const signe = ALPHABET[randomInt(ALPHABET.length)];
    return i > 0 && i % 4 === 0 ? `-${signe}` : signe;
  }).join('');
