import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';
import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { chargerSessions } from './chargeur.ts';

type Props = { formationId: string };

function CleIncomplete({ formationId }: Props) {
  const { data } = useQuery({
    queryKey: ['sessions'],
    queryFn: () => chargerSessions(formationId),
  });
  return <p>Clé incomplète : {data?.join(', ')}</p>;
}

function CleComplete({ formationId }: Props) {
  const { data } = useQuery({
    queryKey: ['sessions', formationId],
    queryFn: () => chargerSessions(formationId),
  });
  return <p>Clé complète : {data?.join(', ')}</p>;
}

function Essai() {
  const [formationId, setFormationId] = useState('f1');
  return (
    <>
      <button onClick={() => setFormationId('f3')}>React</button>
      <CleIncomplete formationId={formationId} />
      <CleComplete formationId={formationId} />
      <CleComplete formationId={formationId} />
    </>
  );
}

createRoot(document.querySelector('#root')!).render(
  <QueryClientProvider client={new QueryClient()}>
    <Essai />
  </QueryClientProvider>,
);
