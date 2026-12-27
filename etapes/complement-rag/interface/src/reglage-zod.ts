import * as z from 'zod';

// Zod essaie sinon de produire du code, ce que la page interdit (CSP).
z.config({ jitless: true });
