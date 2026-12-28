import assert from 'node:assert';
import { evaluateAchievements } from '../src/lib/engine/achievements.ts';
import { isSkinUnlocked } from '../src/lib/engine/skins.ts';
const earned = evaluateAchievements({ score: 900, bestCombo: 16, gifts: 20, stars: 8, jollof: 5, golden: 1, survivedSeconds: 60, mode: 'chaos' });
assert.equal(earned.length, 6);
assert.equal(isSkinUnlocked('champagne', 399), false);
assert.equal(isSkinUnlocked('champagne', 400), true);
assert.equal(isSkinUnlocked('emerald', 800), true);
console.log('achievements ok');
