import express, { type RequestHandler } from 'express';
import type { Pool } from 'pg';
import { z } from 'zod';

const Recherche = z.object({ q: z.string().trim().min(2).max(50) });

// `reserver` refuse toute personne qui n'a pas le droit de chercher.
export function creerRecherche(pool: Pool, reserver: RequestHandler) {
  const routes = express.Router();
  routes.get('/api/apprenants', reserver, async (req, res) => {
    const recherche = Recherche.safeParse(req.query);
    if (!recherche.success) {
      res.status(400).json({ message: 'Saisir de 2 à 50 caractères.' });
      return;
    }
    const motif = recherche.data.q.replace(/[\\%_]/g, '\\$&');
    const { rows } = await pool.query(
      `SELECT id, nom FROM personnes
        WHERE role = 'apprenant' AND nom ILIKE $1
        ORDER BY nom, id LIMIT 20`,
      [`%${motif}%`],
    );
    res.json(rows);
  });
  return routes;
}
