import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import { Throttle } from '@nestjs/throttler';
import {
  Personne,
  type PersonneConnectee,
  Publique,
  Reservee,
} from '../acces/decorateurs.js';
import { Reponse, ReponseErreur, ReponseListe } from '../commun/reponse.js';
import {
  type Compte,
  type NouveauCompte,
  type NouveauRole,
  type PageComptes,
  type Personne as PersonneNommee,
  schemaCompte,
  schemaNouveauCompte,
  schemaNouveauRole,
  schemaPageComptes,
  schemaPersonne,
} from '@centre/contrats/compte';
import { ComptesService } from './comptes.service.js';

@Controller('utilisateurs')
export class ComptesController {
  constructor(private readonly comptes: ComptesService) {}

  @Post()
  @Publique()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @ApiOperation({ summary: 'Créer son compte' })
  @Reponse(201, 'Le compte créé, avec le rôle apprenant', schemaCompte)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(409, 'Adresse déjà utilisée')
  @ReponseErreur(429, 'Trop de demandes')
  creer(
    @Body({ schema: schemaNouveauCompte }) nouveau: NouveauCompte,
  ): Promise<Compte> {
    return this.comptes.creer(nouveau);
  }

  @Get()
  @Reservee('administrateur')
  @ApiOperation({ summary: 'Lister les comptes' })
  @ReponseListe('Les comptes, par adresse', schemaCompte)
  @ReponseErreur(400, 'Page invalide')
  lister(
    @Query({ schema: schemaPageComptes }) page: PageComptes,
  ): Promise<Compte[]> {
    return this.comptes.lister(page);
  }

  @Get('formateurs')
  @Reservee('responsable')
  @ApiOperation({ summary: 'Lister les formateurs' })
  @ReponseListe('Les formateurs, par nom', schemaPersonne)
  listerFormateurs(): Promise<PersonneNommee[]> {
    return this.comptes.listerFormateurs();
  }

  @Get('moi')
  @Reservee()
  @ApiOperation({ summary: 'Lire son compte' })
  @Reponse(200, 'Le compte connecté', schemaCompte)
  moi(@Personne() personne: PersonneConnectee): Promise<Compte> {
    return this.comptes.trouver(personne.id);
  }

  @Patch(':id')
  @Reservee('administrateur')
  @ApiOperation({ summary: 'Attribuer un rôle' })
  @Reponse(200, 'Le compte modifié', schemaCompte)
  @ReponseErreur(400, 'Rôle inconnu')
  @ReponseErreur(404, 'Compte inconnu')
  attribuerRole(
    @Param('id') id: string,
    @Body({ schema: schemaNouveauRole }) { role }: NouveauRole,
    @Personne() personne: PersonneConnectee,
  ): Promise<Compte> {
    return this.comptes.attribuerRole(id, role, personne.id);
  }
}
