import { Inject, Injectable } from '@nestjs/common';
import { z } from 'zod';

export const REGLAGES_VECTEURS = Symbol('REGLAGES_VECTEURS');
export type ReglagesVecteurs = {
  url: string;
  cle: string;
  nom: string;
  delaiMs: number;
  // Mesurée par l'évaluation : elle ne vaut que pour un modèle.
  distanceMax: number;
};

// La même que dans contract.prisma.
export const DIMENSION = 768;

const schemaReponse = z.object({
  data: z.array(
    z.object({
      index: z.number().int(),
      embedding: z.array(z.number()).length(DIMENSION),
    }),
  ),
});

export class ErreurVecteurs extends Error {
  override readonly name = 'ErreurVecteurs';
}

@Injectable()
export class VecteursService {
  constructor(
    @Inject(REGLAGES_VECTEURS) private readonly reglages: ReglagesVecteurs,
  ) {}

  get modele(): string {
    return this.reglages.nom;
  }

  get distanceMax(): number {
    return this.reglages.distanceMax;
  }

  // Un vecteur par texte, dans le même ordre.
  async calculer(textes: string[]): Promise<number[][]> {
    const { url, cle, nom, delaiMs } = this.reglages;
    if (!url) throw new ErreurVecteurs('Aucun modèle de vecteurs configuré');

    const reponse = await fetch(`${url}/embeddings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(cle && { Authorization: `Bearer ${cle}` }),
      },
      body: JSON.stringify({ model: nom, input: textes }),
      signal: AbortSignal.timeout(delaiMs),
    });
    if (!reponse.ok) {
      await reponse.body?.cancel();
      throw new ErreurVecteurs(`Le service a répondu ${reponse.status}`);
    }
    const { data } = schemaReponse.parse(await reponse.json());
    if (data.length !== textes.length) {
      throw new ErreurVecteurs('Le nombre de vecteurs ne convient pas');
    }
    return data
      .toSorted((a, b) => a.index - b.index)
      .map(({ embedding }) => embedding);
  }
}
