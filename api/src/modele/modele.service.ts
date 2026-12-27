import { lireBlocs } from '@centre/contrats/flux';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { z } from 'zod';

export const REGLAGES_MODELE = Symbol('REGLAGES_MODELE');
export type ReglagesModele = {
  url: string;
  cle: string;
  nom: string;
  delaiMs: number;
};

export type Demande = {
  consigne: string;
  donnees: unknown;
  schema: z.ZodType;
  jetonsMax: number;
};

// Ce que l'application lit dans chaque morceau, et rien d'autre.
const schemaMorceau = z.object({
  choices: z.array(
    z.object({
      delta: z.object({ content: z.string().nullish() }),
      finish_reason: z.string().nullish(),
    }),
  ),
  usage: z
    .object({ prompt_tokens: z.number(), completion_tokens: z.number() })
    .nullish(),
});

export class ErreurModele extends Error {
  override readonly name = 'ErreurModele';
}

@Injectable()
export class ModeleService {
  private readonly journal = new Logger('Modèle');

  constructor(
    @Inject(REGLAGES_MODELE) private readonly reglages: ReglagesModele,
  ) {}

  async *generer(demande: Demande, abandon: AbortSignal) {
    const { url, cle, delaiMs } = this.reglages;
    if (!url) throw new ErreurModele('Aucun modèle configuré');

    const debut = performance.now();
    const reponse = await fetch(`${url}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(cle && { Authorization: `Bearer ${cle}` }),
      },
      body: JSON.stringify(this.composer(demande)),
      signal: AbortSignal.any([abandon, AbortSignal.timeout(delaiMs)]),
    });
    if (!reponse.ok || !reponse.body) {
      await reponse.body?.cancel();
      throw new ErreurModele(`Le service a répondu ${reponse.status}`);
    }

    let fin: string | undefined;
    for await (const { donnees } of lireBlocs(reponse.body)) {
      if (donnees === '[DONE]') break;
      const { choices, usage } = schemaMorceau.parse(JSON.parse(donnees));
      const [choix] = choices;
      if (choix?.delta.content) yield choix.delta.content;
      fin = choix?.finish_reason ?? fin;
      // Des nombres, jamais le texte : il peut contenir une donnée.
      if (usage) this.noter(usage, performance.now() - debut);
    }
    if (fin !== 'stop') throw new ErreurModele(`Réponse coupée : ${fin}`);
  }

  private composer({ consigne, donnees, schema, jetonsMax }: Demande) {
    return {
      model: this.reglages.nom,
      temperature: 0,
      max_tokens: jetonsMax,
      stream: true,
      stream_options: { include_usage: true },
      response_format: {
        type: 'json_schema',
        json_schema: {
          name: 'reponse',
          strict: true,
          schema: z.toJSONSchema(schema),
        },
      },
      messages: [
        { role: 'system', content: consigne },
        { role: 'user', content: JSON.stringify(donnees) },
      ],
    };
  }

  private noter(
    usage: { prompt_tokens: number; completion_tokens: number },
    duree: number,
  ) {
    const { prompt_tokens: lus, completion_tokens: produits } = usage;
    const secondes = (duree / 1000).toFixed(1);
    this.journal.log(`${lus} jetons lus, ${produits} produits, ${secondes} s`);
  }
}
