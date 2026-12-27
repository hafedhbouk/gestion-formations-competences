```ts
  // La règle R4 : possible avant le début, la place est libérée.
  annuler(id: string, apprenantId: string): Promise<Inscription> {
    return this.base.transaction(async (tx) => {
      const { Inscription, Session, Inscrit } = tx.orm.public;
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

      // Vérifier si il y a des personnes en attente
      const enAttente = await Inscrit
        .where({ session: inscription.sessionId, statut: 'active' })
        .orderBy((i) => i.inscriteLe.asc())
        .forNoKeyUpdate()
        .first();
      if (enAttente) {
        await enAttente.updateFirst({
          statut: 'active',
          inscriteLe: inscription.inscriteLe,
        });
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
```