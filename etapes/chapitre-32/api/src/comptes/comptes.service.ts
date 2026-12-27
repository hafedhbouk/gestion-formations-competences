import { Inject, Injectable, Logger } from '@nestjs/common';
import { Refus } from '../commun/refus.js';
import type { ClientBase } from '../prisma/client.js';
import { violeUnicite } from '../prisma/erreurs.js';
import { BASE } from '../prisma/prisma.module.js';
import type {
  Compte,
  Identifiants,
  NouveauCompte,
  PageComptes,
  Personne,
  Role,
} from '@centre/contrats/compte';
import { hacher, verifier } from './mot-de-passe.js';

// Empreinte d'un texte inconnu : elle occupe le temps d'une vraie vérification.
const LEURRE = await hacher(crypto.randomUUID());

@Injectable()
export class ComptesService {
  private readonly journal = new Logger('Sécurité');

  constructor(@Inject(BASE) private readonly base: ClientBase) {}

  async creer({ motDePasse, ...identite }: NouveauCompte): Promise<Compte> {
    const empreinte = await hacher(motDePasse);
    try {
      return await this.base.transaction(async (tx) => {
        const compte = await tx.orm.public.Utilisateur.create(identite);
        const utilisateurId = compte.id;
        await tx.orm.public.MotDePasse.create({ utilisateurId, empreinte });
        return compte;
      });
    } catch (erreur) {
      if (!violeUnicite(erreur, 'utilisateur')) throw erreur;
      throw new Refus('courriel-deja-utilise', 'Cette adresse a un compte.');
    }
  }

  async identifier(identifiants: Identifiants): Promise<Compte> {
    const { courriel, motDePasse } = identifiants;
    const trouve = await this.base.orm.public.Utilisateur.where({ courriel })
      .include('motDePasse')
      .first();

    const empreinte = trouve?.motDePasse?.empreinte ?? LEURRE;
    const exact = await verifier(motDePasse, empreinte);
    if (!trouve || !exact) {
      throw new Refus(
        'identifiants-incorrects',
        'Adresse ou mot de passe incorrect.',
      );
    }
    const { motDePasse: _empreinte, ...compte } = trouve;
    return compte;
  }

  async trouver(id: string): Promise<Compte> {
    const compte = await this.base.orm.public.Utilisateur.first({ id });
    if (!compte) throw new Refus('compte-inconnu', "Ce compte n'existe pas.");
    return compte;
  }

  async lister({ apres, limite }: PageComptes): Promise<Compte[]> {
    return this.base.orm.public.Utilisateur.orderBy((u) => u.courriel.asc())
      .with((q) => apres !== undefined && q.cursor({ courriel: apres }))
      .limit(limite)
      .all();
  }

  async listerFormateurs(): Promise<Personne[]> {
    return this.base.orm.public.Utilisateur.where({ role: 'formateur' })
      .select('id', 'nom')
      .orderBy((u) => u.nom.asc())
      .all();
  }

  async attribuerRole(id: string, role: Role, par: string): Promise<Compte> {
    // Sinon, le dernier administrateur pourrait se retirer ses droits.
    if (id === par) {
      throw new Refus('acces-refuse', 'Un autre compte doit le faire.');
    }
    const compte = await this.base.transaction(async (tx) => {
      const { Utilisateur, JetonRenouvellement } = tx.orm.public;
      // L'ancien rôle ne pourra plus être renouvelé.
      await JetonRenouvellement.where({ utilisateurId: id }).deleteAll();
      return Utilisateur.where({ id }).updateFirst({ role });
    });
    if (!compte) throw new Refus('compte-inconnu', "Ce compte n'existe pas.");
    this.journal.log(`rôle ${role} attribué à ${id} par ${par}`);
    return compte;
  }
}
