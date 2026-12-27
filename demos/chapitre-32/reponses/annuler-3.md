```ts
  // La règle R4 : possible avant le début, la place est libérée.
  annuler(id: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Inscription, Session, InscriptionListeAttente } = tx.orm.public;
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

      const annulee = await mienne.updateFirst({
        statut: 'annulee',
        annuleeLe,
      });
      if (!annulee) throw inscriptionInconnue();

      if (inscription.statut === 'en_attente') {
        const attente = await InscriptionListeAttente
          .where({ session: inscription.sessionId })
          .orderBy((i) => i.inscritDepuis.asc())
          .first();
        if (attente) {
          await Inscription.updateFirst({
            where: { id: attente.id },
            data: { statut: 'active' },
          });
        }
      }

      return annulee;
    });
  }
```
```