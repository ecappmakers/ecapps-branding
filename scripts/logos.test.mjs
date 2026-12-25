// node --test scripts/logos.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';
import { PRODUCT_BRANDING } from '../dist/index.js';

test('every logo is the one of its icon', () => {
  const r = spawnSync(process.execPath, [path.join(import.meta.dirname, 'logos.mjs'), '--check'], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
});

test('the compiled package has them too, and no two logos share a name inside', () => {
  assert.match(PRODUCT_BRANDING.pixos.logoSvg, /#fbbf24/); // the gold of its landing page, not the old purple
  const names = Object.values(PRODUCT_BRANDING).flatMap(p => [...p.logoSvg.matchAll(/id="([^"]+)"/g)].map(m => m[1]));
  assert.equal(new Set(names).size, names.length);
  for (const { id, logoSvg } of Object.values(PRODUCT_BRANDING)) for (const [, name] of logoSvg.matchAll(/url\(#([^)]+)\)/g)) assert.ok(logoSvg.includes(`id="${name}"`), `${id}: ${name}`);
});
