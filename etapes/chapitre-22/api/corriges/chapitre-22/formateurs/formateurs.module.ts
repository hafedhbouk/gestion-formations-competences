import {
  Controller,
  Get,
  Injectable,
  Module,
  NotFoundException,
  Param,
} from '@nestjs/common';

export interface Formateur {
  id: string;
  nom: string;
  specialites: string[];
}

@Injectable()
export class FormateursService {
  readonly #formateurs: Formateur[] = [
    { id: 'amina', nom: 'Amina', specialites: ['donnees'] },
    { id: 'yassine', nom: 'Yassine', specialites: ['developpement'] },
  ];

  lister(): Formateur[] {
    return structuredClone(this.#formateurs);
  }

  trouver(id: string): Formateur | undefined {
    return this.lister().find((f) => f.id === id);
  }
}

@Controller('formateurs')
export class FormateursController {
  constructor(private readonly formateurs: FormateursService) {}

  @Get()
  lister(): Formateur[] {
    return this.formateurs.lister();
  }

  @Get(':id')
  trouver(@Param('id') id: string): Formateur {
    const formateur = this.formateurs.trouver(id);
    if (!formateur) {
      throw new NotFoundException(`Formateur inconnu : ${id}`);
    }
    return formateur;
  }
}

@Module({
  controllers: [FormateursController],
  providers: [FormateursService],
  exports: [FormateursService],
})
export class FormateursModule {}
