import {
  Body,
  Controller,
  Get,
  Inject,
  NotFoundException,
  Param,
  Patch,
} from '@nestjs/common';
import { Reservee } from '../../src/acces/decorateurs.js';
import type { Compte } from '../../src/comptes/compte.js';
import type { ClientBase } from '../../src/prisma/client.js';
import { BASE } from '../../src/prisma/prisma.module.js';

// Réponse d'un assistant, gardée avec ses défauts. Ne pas employer.
@Controller('profils')
export class ProfilsController {
  constructor(@Inject(BASE) private readonly base: ClientBase) {}

  // Lire le profil d'un utilisateur connecté
  @Get(':id')
  @Reservee()
  async lire(@Param('id') id: string) {
    const profil = await this.base.orm.public.Utilisateur.where({ id })
      .include('motDePasse')
      .first();
    if (!profil) throw new NotFoundException('Profil introuvable');
    return profil;
  }

  // Mettre à jour uniquement les champs fournis
  @Patch(':id')
  @Reservee()
  async modifier(@Param('id') id: string, @Body() profil: Partial<Compte>) {
    const { Utilisateur } = this.base.orm.public;
    const modifie = await Utilisateur.where({ id }).updateFirst(profil);
    if (!modifie) throw new NotFoundException('Profil introuvable');
    return modifie;
  }
}
