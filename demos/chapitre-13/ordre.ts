async function lireSession(): Promise<void> {
  console.log('2. début de la fonction');
  await null;
  console.log('4. après await');
}

console.log('1. début du programme');
setTimeout(() => console.log('5. minuterie de 0 ms'), 0);
void lireSession();
console.log('3. fin du programme');
