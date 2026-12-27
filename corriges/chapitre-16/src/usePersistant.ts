import { useEffect, useState } from 'react';

function lire<T>(cle: string, garde: (v: unknown) => v is T, defaut: T): T {
  try {
    const valeur: unknown = JSON.parse(localStorage.getItem(cle) ?? 'null');
    return garde(valeur) ? valeur : defaut;
  } catch {
    return defaut;
  }
}

export function usePersistant<T>(
  cle: string,
  garde: (valeur: unknown) => valeur is T,
  defaut: T,
) {
  const [valeur, setValeur] = useState(() => lire(cle, garde, defaut));

  useEffect(() => {
    try {
      localStorage.setItem(cle, JSON.stringify(valeur));
    } catch {
      // Stockage indisponible : la valeur reste en mémoire.
    }
  }, [cle, valeur]);

  return [valeur, setValeur] as const;
}
