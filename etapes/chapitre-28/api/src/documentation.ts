import type { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  type OpenAPIObject,
  SwaggerModule,
} from '@nestjs/swagger';

export function decrireApi(app: INestApplication): OpenAPIObject {
  const description = new DocumentBuilder()
    .setTitle('Centre de formation')
    .setDescription('API de gestion des formations et des compétences')
    .setVersion('0.1')
    .addBearerAuth()
    .build();

  return SwaggerModule.createDocument(app, description);
}

export function publierDocumentation(app: INestApplication): void {
  SwaggerModule.setup('api/documentation', app, () => decrireApi(app), {
    jsonDocumentUrl: 'api/openapi.json',
  });
}
