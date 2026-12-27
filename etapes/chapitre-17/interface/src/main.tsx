import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import './styles/entree.css';

const racine = document.querySelector('#root');
if (racine === null) throw new Error('Élément #root absent');

createRoot(racine).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
