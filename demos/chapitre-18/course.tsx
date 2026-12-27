import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { chargerSessions } from './chargeur.ts';

function Sessions({ formationId }: { formationId: string }) {
  const [sessions, setSessions] = useState<string[]>();

  useEffect(() => {
    void chargerSessions(formationId).then(setSessions);
  }, [formationId]);

  return <p>{sessions?.join(', ') ?? 'Chargement…'}</p>;
}

function SessionsProtegees({ formationId }: { formationId: string }) {
  const [sessions, setSessions] = useState<string[]>();

  useEffect(() => {
    let actuelle = true;
    void chargerSessions(formationId).then((liste) => {
      if (actuelle) setSessions(liste);
    });
    return () => {
      actuelle = false;
    };
  }, [formationId]);

  return <p>{sessions?.join(', ') ?? 'Chargement…'}</p>;
}

function Essai() {
  const [formationId, setFormationId] = useState('f1');

  return (
    <>
      <button onClick={() => setFormationId('f1')}>SQL</button>
      <button onClick={() => setFormationId('f3')}>React</button>
      <h1>{formationId === 'f1' ? 'SQL' : 'React'}</h1>
      <Sessions formationId={formationId} />
      <SessionsProtegees formationId={formationId} />
    </>
  );
}

createRoot(document.querySelector('#root')!).render(<Essai />);
