import {
  Global,
  Inject,
  Logger,
  Module,
  type OnApplicationShutdown,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Environnement } from '../configuration/environnement.js';
import { type ClientBase, creerClient } from './client.js';

export const BASE = Symbol('BASE');

@Global()
@Module({
  providers: [
    {
      provide: BASE,
      inject: [ConfigService],
      useFactory: (config: ConfigService<Environnement, true>) => {
        const journal = new Logger('SQL');
        return creerClient(
          config.get('DATABASE_URL', { infer: true }),
          config.get('JOURNAL_SQL', { infer: true })
            ? (sql) => journal.log(sql)
            : undefined,
        );
      },
    },
  ],
  exports: [BASE],
})
export class PrismaModule implements OnApplicationShutdown {
  constructor(@Inject(BASE) private readonly base: ClientBase) {}

  async onApplicationShutdown(): Promise<void> {
    await this.base.close();
  }
}
