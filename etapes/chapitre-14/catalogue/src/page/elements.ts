export function trouver<T extends Element>(
  parent: ParentNode,
  selecteur: string,
  type: new () => T,
): T {
  const element = parent.querySelector(selecteur);
  if (!(element instanceof type)) {
    throw new Error(`Élément absent ou inattendu : ${selecteur}`);
  }
  return element;
}
