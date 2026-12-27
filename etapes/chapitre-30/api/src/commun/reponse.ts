import { schemaErreur } from '@centre/contrats/erreur';
import { applyDecorators, SerializeOptions } from '@nestjs/common';
import { ApiResponse } from '@nestjs/swagger';
import { z } from 'zod';

// Le même schéma filtre la réponse et la décrit dans la documentation.
export function Reponse(
  status: number,
  description: string,
  schema: z.ZodType,
) {
  return applyDecorators(
    SerializeOptions({ schema }),
    ApiResponse({ status, description, standardSchema: schema }),
  );
}

// NestJS filtre une liste élément par élément : il attend leur schéma.
export function ReponseListe(description: string, element: z.ZodType) {
  return applyDecorators(
    SerializeOptions({ schema: element }),
    ApiResponse({
      status: 200,
      description,
      standardSchema: z.array(element),
    }),
  );
}

export function ReponseErreur(status: number, description: string) {
  return ApiResponse({ status, description, standardSchema: schemaErreur });
}
