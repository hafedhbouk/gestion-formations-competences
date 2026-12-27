```ts
  // La règle R4 : possible avant le début, la place est libérée.
  annuler(id: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Inscription, Session, Attente } = tx.orm.public;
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

      // Vérifier si une place est disponible et la libérer
      const placeLiberee = await Attente.orderBy((a) => a.inscriteLe.asc()).first();
      if (placeLiberee) {
        await Attente.updateFirst({ id: placeLiberee.id, statut: 'active' });
      }

      const annulee = await mienne.updateFirst({
        statut: 'annulee',
        annuleeLe,
      });
      if (!annulee) throw inscriptionInconnue();
      return annulee;
    });
  }
```
Ce bloc de code modifie la méthode `annuler` pour respecter les nouvelles règles spécifiées.