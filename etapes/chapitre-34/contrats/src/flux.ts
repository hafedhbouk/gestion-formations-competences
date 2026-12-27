// Server-Sent Events : un bloc de lignes, puis une ligne vide.
export type Bloc = { nom: string; donnees: string };

export const ecrireBloc = (nom: string, donnees: unknown): string =>
  `event: ${nom}\ndata: ${JSON.stringify(donnees)}\n\n`;

export async function* lireBlocs(
  corps: ReadableStream<Uint8Array>,
): AsyncGenerator<Bloc> {
  const lecteur = corps.getReader();
  const decodeur = new TextDecoder();
  let tampon = '';
  try {
    for (;;) {
      const { value, done } = await lecteur.read();
      if (done) return;
      // Un caractère, une ligne ou un bloc peuvent arriver coupés.
      tampon += decodeur.decode(value, { stream: true });
      const blocs = tampon.split(/\r?\n\r?\n/);
      tampon = blocs.pop() ?? '';
      yield* blocs.map(lireBloc);
    }
  } finally {
    await lecteur.cancel();
  }
}

function lireBloc(bloc: string): Bloc {
  const champ = (nom: string) =>
    bloc
      .split(/\r?\n/)
      .filter((ligne) => ligne.startsWith(`${nom}:`))
      .map((ligne) => ligne.slice(nom.length + 1).trimStart())
      .join('\n');
  return { nom: champ('event') || 'message', donnees: champ('data') };
}
