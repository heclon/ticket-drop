import test from 'node:test';
import assert from 'node:assert/strict';
import { hold } from '../src/holds.ts';

test('a live hold blocks others until it expires', () => {
  const seat = hold({}, 'ana', 0, 1000)!;
  assert.equal(hold(seat, 'ben', 999), null);
  assert.equal(hold(seat, 'ben', 1000)?.heldBy, 'ben');
  assert.equal(hold({ soldTo: 'ana' }, 'ben', 0), null);
});
