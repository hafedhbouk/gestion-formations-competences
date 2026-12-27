// attendu vaut null quand la fonction doit lever une RangeError.
export type Cas = { nom: string; donnees: string[]; attendu: string | null };
export type Tache = { fonction: string; cas: Cas[] };
