import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { servicePage } from './src/page.js';
import { findProblems } from './src/structure.js';
import { WORDS } from './src/words.js';

const from = (path) => new URL(path, import.meta.url);
const languages = Object.keys(WORDS);

async function readServices(language) {
  const files = (await readdir(from(`content/${language}/`))).filter((file) => file.endsWith('.json')).sort();

  return Promise.all(
    files.map(async (file) => ({
      language,
      name: basename(file, '.json'),
      content: JSON.parse(await readFile(from(`content/${language}/${file}`), 'utf8')),
    })),
  );
}

const services = (await Promise.all(languages.map(readServices))).flat();
const problems = findProblems(services, languages);

if (problems.length > 0) {
  console.error(`No page was written. Problems: ${problems.length}\n\n${problems.join('\n')}`);
  process.exit(1);
}

await rm(from('dist/'), { recursive: true, force: true });

for (const language of languages) {
  const inLanguage = services.filter((service) => service.language === language);
  await mkdir(from(`dist/${language}/`), { recursive: true });

  for (const service of inLanguage) {
    await writeFile(from(`dist/${language}/${service.name}.html`), servicePage(service, inLanguage));
  }
}

await cp(from('src/page.css'), from('dist/page.css'));
console.log(`Pages: ${services.length}, languages: ${languages.length}`);
