// Exercice 4 : PATCH /api/formations/:id
import {
  Body,
  Controller,
  Inject,
  Injectable,
  Param,
  Patch,
} from '@nestjs/common';
import { ApiOperation } from '@nestjs/swagger';
import type { z } from 'zod';
import { Refus } from '../../src/commun/refus.js';
import { Reponse, ReponseErreur } from '../../src/commun/reponse.js';
import {
  DEPOT_FORMATIONS,
  type DepotFormations,
} from '../../src/formations/depot-formations.js';
import {
  type Formation,
  schemaFormation,
  schemaNouvelleFormation,
} from '../../src/formations/formation.js';
import { FormationsService } from '../../src/formations/formations.service.js';

export const schemaModification = schemaNouvelleFormation
  .partial()
  .refine((m) => Object.keys(m).length > 0, {
    error: 'Indiquez au moins un champ à modifier.',
  });
type Modification = z.infer<typeof schemaModification>;

@Injectable()
export class ModificationService {
  constructor(
    private readonly formations: FormationsService,
    @Inject(DEPOT_FORMATIONS) private readonly depot: DepotFormations,
  ) {}

  async modifier(id: string, modification: Modification): Promise<Formation> {
    const actuelle = await this.formations.trouver(id);
    const autres = (await this.depot.lister()).filter((f) => f.id !== id);
    if (autres.some((f) => f.titre === modification.titre)) {
      throw new Refus('titre-deja-utilise', 'Une formation porte ce titre.');
    }
    const modifiee: Formation = { ...actuelle, ...modification };
    await this.depot.enregistrer(modifiee);
    return modifiee;
  }
}

@Controller('formations')
export class ModificationController {
  constructor(private readonly service: ModificationService) {}

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une formation' })
  @Reponse(200, 'La formation modifiée', schemaFormation)
  @ReponseErreur(400, 'Données invalides')
  @ReponseErreur(404, 'Formation inconnue')
  @ReponseErreur(409, 'Titre déjà utilisé')
  modifier(
    @Param('id') id: string,
    @Body({ schema: schemaModification }) modification: Modification,
  ): Promise<Formation> {
    return this.service.modifier(id, modification);
  }
}
