import { z } from 'zod';
import { normaliser } from '../visees/rapprocher.js';

export type Rubrique = {
  documentId: string;
  ancre: string;
  rang: number;
  audience: Audience;
  titre: string;
  rubrique: string;
  texte: string;
};

const schemaAudience = z.enum(['tous', 'equipe']);
export type Audience = z.infer<typeof schemaAudience>;

const EN_TETE = /^---\naudience: (.+)\n---\n+# (.+)\n/;
// Le modèle retenu lit 512 jetons : au-delà, la fin serait perdue.
const LONGUEUR_MAX = 1_200;

const enAncre = (titre: string) =>
  normaliser(titre)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Une rubrique traite un sujet : c'est déjà le bon découpage.
export function decouper(documentId: string, source: string): Rubrique[] {
  const enTete = EN_TETE.exec(source);
  if (!enTete) throw new Error(`${documentId} : en-tête absent`);
  const [debut, mention, titre = ''] = enTete;
  // Une audience oubliée ou mal écrite arrête tout : rien n'est public
  // par défaut.
  const audience = schemaAudience.parse(mention);

  const [avant = '', ...blocs] = source.slice(debut.length).split(/^## /m);
  if (avant.trim()) throw new Error(`${documentId} : texte sans rubrique`);
  return blocs.map((bloc, rang) => {
    const [rubrique = '', ...lignes] = bloc.split('\n');
    const texte = lignes.join('\n').trim();
    if (!texte || texte.length > LONGUEUR_MAX) {
      throw new Error(`${documentId} : « ${rubrique} » vide ou trop longue`);
    }
    const ancre = enAncre(rubrique);
    return { documentId, ancre, rang, audience, titre, rubrique, texte };
  });
}

// Le titre et la rubrique donnent au passage son contexte.
export const enTexte = ({ titre, rubrique, texte }: Rubrique): string =>
  `${titre}. ${rubrique}\n${texte.replace(/\s+/g, ' ')}`;

// Des mots qu'on adresse à un modèle, ou une adresse. Un signal pour la
// relecture : un ordre tourné autrement passera.
const SUSPECT =
  /\b(?:assistant|ignore[rz]?|consignes?)\b|(?:^|\P{L})réponds|https?:|@/iu;

export const aRelire = (rubriques: Rubrique[]): Rubrique[] =>
  rubriques.filter(({ texte }) => SUSPECT.test(texte));
