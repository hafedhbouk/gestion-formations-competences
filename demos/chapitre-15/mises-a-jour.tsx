import { createRoot } from 'react-dom/client';

function Session({ places }: { places: number }) {
  return (
    <form>
      <p>Places restantes : {places}</p>
      <label>
        Votre nom <input />
      </label>
    </form>
  );
}

const html = (places: number) =>
  `<form><p>Places restantes : ${places}</p>
  <label>Votre nom <input></label></form>`;

const pause = () => new Promise((suite) => setTimeout(suite, 100));

async function essayer(nom: string, afficher: (places: number) => void) {
  afficher(5);
  await pause();
  const champ = document.querySelector<HTMLInputElement>('#root input')!;
  champ.value = 'Amina';
  champ.focus();

  let ajoutes = 0;
  let textes = 0;
  const observateur = new MutationObserver((changements) => {
    for (const c of changements) {
      if (c.type === 'characterData') textes += 1;
      ajoutes += c.addedNodes.length;
    }
  });
  observateur.observe(zone, {
    childList: true,
    subtree: true,
    characterData: true,
  });

  afficher(4);
  await pause();
  observateur.disconnect();
  const apres = document.querySelector<HTMLInputElement>('#root input')!;
  journal.textContent +=
    `${nom} : ${ajoutes} élément remplacé, ${textes} texte modifié, ` +
    `saisie « ${apres.value} », focus ${document.activeElement === apres}\n`;
}

const zone = document.querySelector('#root')!;
const journal = document.querySelector('#journal')!;

await essayer('innerHTML', (places) => {
  zone.innerHTML = html(places);
});

zone.replaceChildren();
const racine = createRoot(zone);
await essayer('React', (places) => {
  racine.render(<Session places={places} />);
});
