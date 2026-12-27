import { Controller, Get, Module } from '@nestjs/common';

@Controller('sante')
export class SanteController {
  @Get()
  lire(): { etat: string } {
    return { etat: 'ok' };
  }
}

@Module({ controllers: [SanteController] })
export class SanteModule {}
