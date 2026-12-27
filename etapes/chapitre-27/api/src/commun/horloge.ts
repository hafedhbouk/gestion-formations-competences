export type Horloge = () => string;

export const HORLOGE = Symbol('HORLOGE');

// Le format suédois écrit la date locale sous la forme AAAA-MM-JJ.
export const horlogeSysteme: Horloge = () =>
  new Date().toLocaleDateString('sv-SE');
