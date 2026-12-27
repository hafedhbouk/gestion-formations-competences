// Le même calcul, placé après l'affichage d'un premier message.
function occuper(duree) {
  const fin = performance.now() + duree;
  while (performance.now() < fin) { /* attente active */ }
}

setTimeout(() => {
  document.querySelector('#annonce').innerHTML =
    '<p class="annonce">Les inscriptions ferment le 1er mars.</p>';
}, 1000);

const resultat = document.querySelector('#resultat');
document.querySelector('#calculer').addEventListener('click', () => {
  resultat.textContent = 'Recherche en cours.';
  requestAnimationFrame(() => {
    setTimeout(() => {
      occuper(400);
      resultat.textContent = 'Une session trouvée.';
    });
  });
});
