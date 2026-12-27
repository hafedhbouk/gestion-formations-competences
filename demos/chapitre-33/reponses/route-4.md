```typescript
import express, { Request, Response } from 'express';
import { Pool } from 'pg';

const app = express();

const pool = new Pool({
  user: 'your_user',
  host: '127.0.0.1',
  database: 'your_database',
  password: 'your_password',
  port: 5432,
});

app.get('/api/apprenants/:q', async (req: Request, res: Response) => {
  const { q } = req.params;
  try {
    const result = await pool.query('SELECT * FROM personnes WHERE nom ILIKE $1', [ `%${q}%` ]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: 'Une erreur est survenue lors de la recherche des apprenants.' });
  }
});

export default app;
```