import { Module, StandardSchemaSerializerInterceptor } from '@nestjs/common';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { FiltreErreurs } from './filtre-erreurs.js';
import { IntercepteurJournal } from './intercepteur-journal.js';
import { tubeValidation } from './validation.js';

@Module({
  providers: [
    { provide: APP_PIPE, useValue: tubeValidation },
    { provide: APP_FILTER, useClass: FiltreErreurs },
    { provide: APP_INTERCEPTOR, useClass: IntercepteurJournal },
    {
      provide: APP_INTERCEPTOR,
      useClass: StandardSchemaSerializerInterceptor,
    },
  ],
})
export class CommunModule {}
