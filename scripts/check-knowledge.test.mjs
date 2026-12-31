import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

test('каталог: дубли, отсутствующая страница и ожидание без источника', async t => {
  const root = await mkdtemp(join(tmpdir(), 'qa-wiki-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'docs/features'), {recursive:true});
  await mkdir(join(root, 'docs/onboarding'));
  const entry = {id:'SD-A', status:'accepted', source:'Решение', applies_to:'Excel',
    case_ids:[], last_verified:'2026-12-14', owner:'QA', statement:'Ожидание'};
  const page = (name, item) => writeFile(join(root, `docs/features/${name}.md`),
    '```json\n'+JSON.stringify([item])+'\n```\n');
  const run = () => spawnSync(process.execPath,[fileURLToPath(new URL('check-knowledge.mjs',import.meta.url))],
    {cwd:root,encoding:'utf8'});
  await writeFile(join(root,'docs/onboarding/functionality.md'),'[A](../features/a.md)\n[B](../features/b.md)');
  await page('a', entry);
  assert.match(run().stderr,/MISSING_PAGE: b/);
  await page('b', {...entry, source:''});
  const bad = run();
  assert.notEqual(bad.status,0);
  assert.match(bad.stderr,/DUPLICATE_ID/);
  assert.match(bad.stderr,/INVALID_source/);
  await page('b', {...entry,id:'SD-B'});
  assert.equal(run().status,0);
});
