const choix = document.querySelector('#theme');

choix.addEventListener('change', () => {
  document.documentElement.dataset.theme = choix.value;
});
