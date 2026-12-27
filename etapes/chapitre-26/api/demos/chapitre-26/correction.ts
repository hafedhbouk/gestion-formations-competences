import { Body, Controller, Get, Inject, Patch } from '@nestjs/common';
import { z } from 'zod';
import {
  Personne,
  type PersonneConnectee,
  Reservee,
} from '../../src/acces/decorateurs.js';
import { Refus } from '../../src/commun/refus.js';
import { Reponse, ReponseErreur } from '../../src/commun/reponse.js';
import { type Compte, schemaCompte } from '../../src/comptes/compte.js';
import { ComptesService } from '../../src/comptes/comptes.service.js';
import type { ClientBase } from '../../src/prisma/client.js';
import { BASE } from '../../src/prisma/prisma.module.js';

const schemaProfil = z.strictObject({
  nom: z.string().trim().min(1).max(80),
});

@Controller('profils/moi')
@Reservee()
export class ProfilController {
  constructor(
    @Inject(BASE) private readonly base: ClientBase,
    private readonly comptes: ComptesService,
  ) {}

  @Get()
  @Reponse(200, 'Mon profil', schemaCompte)
  lire(@Personne() { id }: PersonneConnectee): Promise<Compte> {
    return this.comptes.trouver(id);
  }

  @Patch()
  @Reponse(200, 'Mon profil modifié', schemaCompte)
  @ReponseErreur(400, 'Nom invalide ou champ interdit')
  async modifier(
    @Personne() { id }: PersonneConnectee,
    @Body({ schema: schemaProfil }) profil: z.infer<typeof schemaProfil>,
  ): Promise<Compte> {
    const { Utilisateur } = this.base.orm.public;
    const modifie = await Utilisateur.where({ id }).updateFirst(profil);
    if (!modifie) throw new Refus('compte-inconnu', 'Compte inconnu.');
    return modifie;
  }
}
