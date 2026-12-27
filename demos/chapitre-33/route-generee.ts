// Réponse route-1 du modèle. Seuls changent la connexion et le port,
// lus dans l'environnement. Ne pas employer ce code.
import express, { type Request, type Response } from 'express';
import { Pool } from 'pg';

const app = express();
const pool = new Pool({ connectionString: process.env['BASE_DEMO'] });

app.get('/api/apprenants/:q', async (req: Request, res: Response) => {
  const { q } = req.params;
  try {
    const result = await pool.query(
      'SELECT * FROM personnes WHERE nom ILIKE $1',
      [`%${q}%`],
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

app.listen(4033);
