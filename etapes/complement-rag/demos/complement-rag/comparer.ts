// node demos/complement-rag/comparer.ts [controle], depuis la racine.
// Trois recherches face aux mêmes questions : vecteurs, texte intégral
// de PostgreSQL, puis fusion des deux classements.
import { Client } from 'pg';
import {
  CONTROLE,
  REGLAGE,
} from '../../api/src/documents/evaluation/questions.ts';

const VECTEURS = `
SELECT document_id || '#' || ancre AS cle
FROM passage
WHERE audience = 'tous'
ORDER BY vecteur <=> $1::vector
LIMIT 10`;

const PLEIN_TEXTE = `
WITH question AS (
  -- « ou » entre les mots : aucun passage ne les contient tous.
  SELECT replace(plainto_tsquery('french', $1)::text, '&', '|')::tsquery AS q
)
SELECT document_id || '#' || ancre AS cle
FROM passage, question,
     to_tsvector('french', titre || ' ' || rubrique || ' ' || texte) AS mots
WHERE mots @@ q AND audience = 'tous'
ORDER BY ts_rank(mots, q) DESC, cle
LIMIT 10`;

const { DATABASE_URL, VECTEURS_URL, VECTEURS_NOM } = process.env;
const client = new Client({ connectionString: DATABASE_URL });
await client.connect();

async function calculer(texte: string): Promise<string> {
  const reponse = await fetch(`${VECTEURS_URL}/embeddings`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: VECTEURS_NOM, input: [texte] }),
  });
  const { data } = (await reponse.json()) as {
    data: { embedding: number[] }[];
  };
  return JSON.stringify(data[0]?.embedding);
}

const classer = async (requete: string, valeur: string): Promise<string[]> =>
  (await client.query(requete, [valeur])).rows.map(({ cle }) => cle);

// Seul le rang compte : les deux notes n'ont pas la même échelle.
function fusionner(...listes: string[][]): string[] {
  const notes = new Map<string, number>();
  for (const liste of listes) {
    for (const [i, cle] of liste.entries()) {
      notes.set(cle, (notes.get(cle) ?? 0) + 1 / (60 + i + 1));
    }
  }
  return [...notes].toSorted((a, b) => b[1] - a[1]).map(([cle]) => cle);
}

const bilan = { vecteurs: [0, 0], texte: [0, 0], fusion: [0, 0] };
const questions = process.argv[2] === 'controle' ? CONTROLE : REGLAGE;
console.log('vecteurs  texte  fusion');
for (const { texte, attendu } of questions) {
  if (!attendu) continue;
  const vecteurs = await classer(VECTEURS, await calculer(texte));
  const mots = await classer(PLEIN_TEXTE, texte);
  const listes = { vecteurs, texte: mots, fusion: fusionner(vecteurs, mots) };
  const rangs = Object.entries(listes).map(([nom, liste]) => {
    const rang = liste.indexOf(attendu) + 1;
    const compte = bilan[nom as keyof typeof bilan];
    if (rang === 1) compte[0]! += 1;
    if (rang >= 1 && rang <= 4) compte[1]! += 1;
    return String(rang || '-').padStart(5);
  });
  console.log(`${rangs.join('   ')}   ${texte}`);
}
await client.end();
for (const [nom, [premier, quatre]] of Object.entries(bilan)) {
  console.log(`${nom} : premier ${premier}, parmi quatre ${quatre}`);
}
