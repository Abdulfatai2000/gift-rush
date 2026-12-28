import assert from 'node:assert';
import { challengeText } from '../src/lib/share/text.ts';
const text = challengeText('Abdulfatai', 1565, 'chaos', 'https://example.com/gift-rush');
assert.match(text, /1,565/);
assert.match(text, /Chaos/);
assert.match(text, /https:\/\/example\.com\/gift-rush/);
console.log('share ok');
