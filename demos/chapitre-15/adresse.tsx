import { createRoot } from 'react-dom/client';

const titre = 'SQL <img src="x" onerror="alert(1)">';
const adresse = "javascript:document.body.dataset.attaque='oui'";

createRoot(document.querySelector('#root')!).render(
  <p>
    {titre} <a href={adresse}>Voir</a>
  </p>,
);
