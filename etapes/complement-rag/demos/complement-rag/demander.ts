// npm run build -w api, puis, depuis api/ :
// node ../demos/complement-rag/demander.ts formateur "Une question ?"
import { preparer } from '../../api/dist/documents/outillage.js';

const [, , role = 'apprenant', question = ''] = process.argv;
const { base, reponses } = preparer(process.env);
const { signal } = new AbortController();
try {
  console.log(await reponses.repondre(question, role as 'apprenant', signal));
} finally {
  await base.close();
}
