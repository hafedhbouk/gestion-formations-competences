import {
  type CallHandler,
  type ExecutionContext,
  Injectable,
  Logger,
  type NestInterceptor,
} from '@nestjs/common';
import { finalize, type Observable } from 'rxjs';

@Injectable()
export class IntercepteurJournal implements NestInterceptor {
  private readonly journal = new Logger('Durée');

  intercept(
    contexte: ExecutionContext,
    suite: CallHandler,
  ): Observable<unknown> {
    const debut = performance.now();
    const controleur = contexte.getClass().name;
    const methode = contexte.getHandler().name;

    return suite.handle().pipe(
      finalize(() => {
        const duree = (performance.now() - debut).toFixed(1);
        this.journal.log(`${controleur}.${methode} : ${duree} ms`);
      }),
    );
  }
}
