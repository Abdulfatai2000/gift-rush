import assert from 'node:assert';
import { multiplierForCombo, nextCombo } from '../src/lib/engine/combo.ts';
assert.equal(multiplierForCombo(0), 1);
assert.equal(multiplierForCombo(5), 2);
assert.equal(multiplierForCombo(15), 4);
assert.equal(multiplierForCombo(99), 4);
assert.equal(nextCombo(3, true), 4);
assert.equal(nextCombo(3, false), 0);
console.log('combo ok');
