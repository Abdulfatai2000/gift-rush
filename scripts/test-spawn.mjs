import assert from 'node:assert';
import { dailySeed } from '../src/lib/engine/daily.ts';
import { mulberry32 } from '../src/lib/engine/rng.ts';
import { createItem } from '../src/lib/engine/spawn.ts';
const a = mulberry32(dailySeed(new Date('2026-12-25T10:00:00')));
const b = mulberry32(dailySeed(new Date('2026-12-25T22:00:00')));
for (let i = 0; i < 20; i++) {
  const x = createItem(i, 'daily', i, a, 1);
  const y = createItem(i, 'daily', i, b, 1);
  assert.equal(x.kind, y.kind);
  assert.equal(x.x, y.x);
}
console.log('spawn ok');
