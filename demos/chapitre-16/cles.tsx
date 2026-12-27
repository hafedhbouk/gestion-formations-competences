import { useState } from 'react';
import { createRoot } from 'react-dom/client';

const SESSIONS = ['SQL', 'Git', 'React'];

function Notes({ parPosition }: { parPosition: boolean }) {
  const [sessions, setSessions] = useState(SESSIONS);

  return (
    <section id={parPosition ? 'position' : 'identite'}>
      <button onClick={() => setSessions(sessions.slice(1))}>
        Retirer la première
      </button>
      <ul>
        {sessions.map((session, position) => (
          <li key={parPosition ? position : session}>
            <label>
              {session} <input />
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
}

createRoot(document.querySelector('#root')!).render(
  <>
    <Notes parPosition />
    <Notes parPosition={false} />
  </>,
);
