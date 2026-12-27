Modifie la méthode `annuler` d'un service NestJS (TypeScript, Prisma 8,
PostgreSQL). Réponds par un seul bloc de code : la méthode complète.

Contexte : une inscription a un statut, « active », « en_attente » ou
« annulee », et un instant d'arrivée `inscriteLe`. Une session a une
capacité et un jour de début. Une session complète peut avoir une liste
d'attente.

Règles à ajouter :
- une place libérée revient aussitôt à la première personne en attente :
  son inscription devient « active » ;
- renoncer à une attente ne donne de place à personne ;
- annuler deux fois la même inscription ne change rien la seconde fois ;
- plusieurs annulations peuvent arriver au même moment. Aucune place ne
  reste libre tant qu'une personne attend.

Contraintes : n'ajoute aucun import, ne change ni la signature ni les refus.

Opérations utiles de Prisma 8 : `.where({ … })`, `.first()`, `.all()`,
`.orderBy((i) => i.colonne.asc())`, `.forNoKeyUpdate()` pour verrouiller les
lignes lues jusqu'à la fin de la transaction, `.updateFirst({ … })`.

Méthode actuelle :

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
      const annulee = await mienne.updateFirst({
        statut: 'annulee',
        annuleeLe,
      });
      if (!annulee) throw inscriptionInconnue();
      return annulee;
    });
  }
```
