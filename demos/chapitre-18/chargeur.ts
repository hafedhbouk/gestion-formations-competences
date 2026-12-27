const SESSIONS: Record<string, string[]> = {
  f1: ['15 mars', '12 avril', '7 juin'],
  f3: ['24 mai'],
};

export let demandes = 0;

// La première formation répond lentement, la seconde rapidement.
export async function chargerSessions(formationId: string) {
  demandes += 1;
  console.log(`demande ${demandes} : ${formationId}`);
  const delai = formationId === 'f1' ? 800 : 100;
  await new Promise((suite) => setTimeout(suite, delai));
  return SESSIONS[formationId] ?? [];
}
