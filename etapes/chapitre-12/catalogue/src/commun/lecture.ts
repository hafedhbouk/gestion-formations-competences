export function lireListe<T>(
  valeur: unknown,
  garde: (element: unknown) => element is T,
): T[] {
  const elements: unknown[] = Array.isArray(valeur) ? valeur : [];
  return elements.filter(garde);
}
