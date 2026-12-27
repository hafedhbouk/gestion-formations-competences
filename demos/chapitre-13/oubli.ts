async function enregistrer(): Promise<void> {
  throw new Error('disque plein');
}

try {
  enregistrer();
  console.log('Enregistré !');
} catch {
  console.log('Échec signalé');
}
