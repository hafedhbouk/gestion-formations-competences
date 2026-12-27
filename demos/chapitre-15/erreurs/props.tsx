function Duree({ heures }: { heures: number }) {
  return <span>{heures} heures</span>;
}

export const absente = <Duree />;
export const texte = <Duree heures="14" />;
