import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const ids = new Set();
const errors = [];
const index = await readFile('docs/onboarding/functionality.md','utf8');
const pages = new Set([...index.matchAll(/\]\(\.\.\/features\/([a-z0-9-]+)\.md\)/g)].map(m=>m[1]));
const files = (await readdir('docs/features')).filter(name=>name.endsWith('.md'));
if (!pages.size) errors.push('EMPTY_INDEX');
for (const page of pages) if (!files.includes(`${page}.md`)) errors.push(`MISSING_PAGE: ${page}`);
const revision = process.argv[2];
if (revision && !/^[a-f0-9]{40}$/.test(revision)) throw Error('INVALID_REVISION');

for (const file of files) {
  if (!pages.has(file.slice(0,-3))) errors.push(`UNLISTED_PAGE: ${file}`);
  const body = await readFile(`docs/features/${file}`,'utf8');
  const blocks = [...body.matchAll(/^```json\r?\n([\s\S]*?)^```[ \t]*\r?$/gm)];
  if (blocks.length !== 1) throw Error(`INVALID_BLOCK: ${file}`);
  const entries = JSON.parse(blocks[0][1]);
  if (!Array.isArray(entries) || !entries.length) throw Error(`EMPTY_PAGE: ${file}`);
  for (const item of entries) {
    for (const key of ['id','statement','source','applies_to','owner','last_verified']) {
      if (typeof item[key] !== 'string' || !item[key].trim()) errors.push(`INVALID_${key}: ${file}`);
    }
    if (!/^[A-Z][A-Z0-9-]+$/.test(item.id)) errors.push(`INVALID_ID: ${file}`);
    if (ids.has(item.id)) errors.push(`DUPLICATE_ID: ${item.id}`);
    ids.add(item.id);
    if (!['accepted','observation','gap','superseded'].includes(item.status)) errors.push(`INVALID_STATUS: ${file}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.last_verified)) errors.push(`INVALID_DATE: ${file}`);
    if (!Array.isArray(item.case_ids)) throw Error(`INVALID_CASES: ${file}`);
    for (const id of item.case_ids) {
      if (typeof id !== 'string' || !/^[A-Z][A-Z0-9-]+$/.test(id)) throw Error(`INVALID_CASE: ${file}`);
      if (revision) {
        try {
          execFileSync('git',['-C','../charts-autotests','grep','-q','-E',`(^|[^A-Za-z0-9-])${id}([^A-Za-z0-9-]|$)`,revision,'--','product-tests','shared-tests']);
        } catch { errors.push(`CASE_NOT_CONFIRMED: ${id} @ ${revision}`); }
      }
    }
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log(`Страниц: ${files.length}, записей: ${ids.size}, сверка ID: ${revision ?? 'NOT_RUN'}`);
