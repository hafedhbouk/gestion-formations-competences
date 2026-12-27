import { Inject, Injectable, Module } from '@nestjs/common';

export type Horloge = () => Date;
export const HORLOGE = Symbol('HORLOGE');

@Injectable()
export class OuvertureService {
  constructor(@Inject(HORLOGE) private readonly maintenant: Horloge) {}

  dater(formationId: string): { formationId: string; ouverteLe: string } {
    return { formationId, ouverteLe: this.maintenant().toISOString() };
  }
}

@Module({
  providers: [
    OuvertureService,
    { provide: HORLOGE, useValue: () => new Date() },
  ],
  exports: [OuvertureService],
})
export class OuvertureModule {}
