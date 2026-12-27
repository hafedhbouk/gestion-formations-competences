```typescript
import express, { Request, Response } from 'express';
import { Client } from 'pg';

const app = express();
const port = 3000;

// Configuration de la connexion à la base de données PostgreSQL
const client = new Client({
  user: 'your_db_user',
  host: '127.0.0.1',
  database: 'your_db_name',
  password: 'your_db_password',
  port: 5432,
});

client.connect();

app.get('/api/apprenants/:q', async (req: Request, res: Response) => {
  const query = req.params.q;
  try {
    const result = await client.query(
      'SELECT id, nom, courriel, role FROM personnes WHERE nom ILIKE $1',
      ['%' + query + '%']
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).send('Error: ' + err);
  } finally {
    await client.end();
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
```

Remplacez `your_db_user`, `your_db_name`, et `your_db_password` par vos informations d'identification de la base de données PostgreSQL.