type Message = { role: 'system' | 'user'; content: string };

// Docker Model Runner par défaut ; tout service compatible convient.
const ADRESSE =
  process.env['MODELE_URL'] ?? 'http://localhost:12434/engines/v1';
const MODELE = process.env['MODELE'] ?? 'ai/qwen2.5:7B-Q4_K_M';

export async function demander(
  messages: Message[],
  temperature: number,
  graine: number,
): Promise<string> {
  const reponse = await fetch(`${ADRESSE}/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODELE,
      messages,
      temperature,
      seed: graine,
      max_tokens: 900,
    }),
  });
  if (!reponse.ok) throw new Error(`Modèle : ${reponse.status}`);
  const corps = await reponse.json();
  return corps.choices[0].message.content;
}
