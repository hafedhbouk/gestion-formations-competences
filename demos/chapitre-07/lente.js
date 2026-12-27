// Un calcul volontairement long, qui bloque la page.
function occuper(duree) {
  const fin = performance.now() + duree;
  while (performance.now() < fin) { /* attente active */ }
}

occuper(300);

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    document.querySelector('#annonce').innerHTML =
      '<p class="annonce">Les inscriptions ferment le 1er mars.</p>';
  }, 1000);

  document.querySelector('#calculer').addEventListener('click', () => {
    occuper(400);
    document.querySelector('#resultat').textContent = 'Une session trouvée.';
  });
});
