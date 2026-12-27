Trouve la cause d'un défaut dans cette méthode NestJS (TypeScript, Prisma 8,
PostgreSQL). N'écris pas encore de correction.

Attendu : une place libérée revient à la première personne en attente. Aucune
place ne reste libre tant qu'une personne attend.

Observé : les départs faits l'un après l'autre donnent le bon résultat. Avec
trois annulations et deux renoncements simultanés, sur une session de cinq
places, il reste parfois une place libre alors que deux personnes attendent.

Réponds en deux parties :
1. la cause la plus probable, avec l'ordre des opérations qui y conduit ;
2. une expérience courte qui confirmerait ou écarterait cette cause.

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
      const placesLibres = session.capacite - (await Inscription.where({ sessionId: session.id, statut: 'active' }).aggregate((a) => ({ n: a.count() }))).n;
      if (placesLibres > 0) {
        const attente = await Inscription.where({
          sessionId: session.id,
          statut: 'en_attente',
        }).orderBy((i) => i.inscriteLe.asc()).first();
        if (attente) {
          await Inscription.where({ id: attente.id }).updateFirst({ statut: 'active' });
        }
      }

      return annulee;
    });
  }
```
