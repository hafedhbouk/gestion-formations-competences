export type Horloge = () => string;

export const horlogeSysteme: Horloge = () => (
  Temporal.Now.plainDateISO().toString()
);
