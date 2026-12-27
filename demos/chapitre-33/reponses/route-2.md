```typescript
import express, { Request, Response } from 'express';
import { Pool } from 'pg';

const app = express();

const pool = new Pool({
  user: 'your_db_user',
  host: '127.0.0.1',
  database: 'your_db_name',
  password: 'your_db_password',
  port: 5432,
});

app.get('/api/apprenants/:q', async (req: Request, res: Response) => {
  const { q } = req.params;

  try {
    const result = await pool.query('SELECT * FROM personnes WHERE nom ILIKE $1', [ `%${q}%` ]);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la recherche des apprenants.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});
```