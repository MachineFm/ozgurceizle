// Run with Node 22+: node --experimental-strip-types --test scripts/test-recovery-position.mjs
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {recoveryPosition} from '../web/src/player/recoveryPosition.ts';

test('keeps the failure position through a replacement that never loads', () => {
  const atError = recoveryPosition(27.5, 1200, 0, 26);
  assert.equal(atError, 27.5);
  assert.equal(recoveryPosition(0, 0, atError, 0), 27.5);
});

test('respects seeking back to the start of loaded media', () => {
  assert.equal(recoveryPosition(0, 1200, 27.5, 27.5), 0);
});

test('uses the last reported time when there is no player or pending seek', () => {
  assert.equal(recoveryPosition(undefined, undefined, 0, 18), 18);
  assert.equal(recoveryPosition(NaN, 0, Infinity, -1), 0);
});
