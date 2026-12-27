import { type Bloc, ecrireBloc, lireBlocs } from '@centre/contrats/flux';

async function lire(...octets: Uint8Array[]) {
  const corps = new ReadableStream<Uint8Array>({
    start(file) {
      for (const morceau of octets) file.enqueue(morceau);
      file.close();
    },
  });
  const blocs: Bloc[] = [];
  for await (const bloc of lireBlocs(corps)) blocs.push(bloc);
  return blocs;
}
const coder = (texte: string) => new TextEncoder().encode(texte);

it('relit ce que l’API écrit, coupé n’importe où', async () => {
  const octets = coder(
    ecrireBloc('competence', { libelle: 'Écrire' }) + ecrireBloc('fin', {}),
  );
  const attendu = [
    { nom: 'competence', donnees: '{"libelle":"Écrire"}' },
    { nom: 'fin', donnees: '{}' },
  ];
  for (let i = 0; i <= octets.length; i++) {
    const recus = await lire(octets.slice(0, i), octets.slice(i));
    expect(recus).toEqual(attendu);
  }
});

it('laisse de côté un bloc inachevé', async () => {
  expect(await lire(coder('data: 1\n\ndata: 2'))).toEqual([
    { nom: 'message', donnees: '1' },
  ]);
});
