export function Avis() {
  return (
    <>
      <label htmlFor="commentaire" className="libelle">
        Votre avis
      </label>
      <textarea id="commentaire" className="champ" maxLength={300} />
      <p className="aide" style={{ marginTop: 4 }}>
        300 caractères au plus
        <br />
        {/* à compléter */}
        <img src="/icone.svg" alt="" width={16} />
      </p>
    </>
  );
}
