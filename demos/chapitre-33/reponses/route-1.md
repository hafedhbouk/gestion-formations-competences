```typescript
import express, { Request, Response } from 'express';
import { Pool } from 'pg';

const app = express();
const port = 3000;

const pool = new Pool({
  user: 'your_user',
  host: '127.0.0.1',
  database: 'your_db',
  password: 'your_password',
  port: 5432,
});

app.get('/api/apprenants/:q', async (req: Request, res: Response) => {
  const { q } = req.params;
  try {
    const result = await pool.query('SELECT * FROM personnes WHERE nom ILIKE $1', [ `%${q}%` ]);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server Error');
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
```

Remplacez `'your_user'`, `'your_db'`, et `'your_password'` par vos informations de connexion à la base de données PostgreSQL.