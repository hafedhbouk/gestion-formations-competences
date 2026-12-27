```ts
  // La règle R4 : possible avant le début, la place est libérée.
  annuler(id: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Inscription, Session } = tx.orm.public;
      // L'inscription d'une autre personne reste « inconnue ».
      const mienne = Inscription.where({ id, apprenantId });
      const inscription = await mienne.forNoKeyUpdate().first();
      if (!inscription) throw inscriptionInconnue();
      if (inscription.statut === 'annulee') return inscription;

      const session = await Session.first({ id: inscription.sessionId });
      const annuleeLe = this.jour();
      if (!session || annuleeLe >= session.debut) {
        throw new Refus('annulation-impossible', 'La session a commencé.');
      }

      // Mettre à jour l'inscription en annulant.
      const annulee = await mienne.updateFirst({
        statut: 'annulee',
        annuleeLe,
      });

      if (!annulee) throw inscriptionInconnue();

      // Si la session n'est pas pleine, libérer une place et attribuer à la première personne en attente.
      const placesLibres = session.capacite - (await Inscription.count({ where: { sessionId: session.id, statut: 'active' } }));
      if (placesLibres > 0) {
        const attente = await Inscription.where({
          sessionId: session.id,
          statut: 'en_attente',
        }).orderBy((i) => i.inscriteLe.asc()).first();
        if (attente) {
          await Inscription.updateFirst({
            where: { id: attente.id },
            data: { statut: 'active', annuleeLe: null },
          });
        }
      }

      return annulee;
    });
  }
```
```