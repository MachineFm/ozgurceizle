// Run with Node 22+: node --experimental-strip-types --test scripts/test-data-saver-levels.mjs
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {dataSaverLevels} from '../web/src/player/dataSaverLevels.ts';

const sd = {height: 360, bitrate: 400_000};
const hd = {height: 720, bitrate: 1_200_000};
const fullHd = {height: 1080, bitrate: 2_500_000};

test('limits automatic selection to the safe prefix', () => {
  assert.deepEqual(dataSaverLevels([sd, hd, fullHd], 480), {cap: 0, fixed: -1});
  assert.deepEqual(dataSaverLevels([sd, {...sd, height: 480}], 480), {cap: 1, fixed: -1});
});

test('picks an eligible rendition when there is no safe prefix', () => {
  assert.deepEqual(dataSaverLevels([hd, sd, fullHd], 480), {cap: -1, fixed: 1});
});

test('keeps HD-only and single-rendition streams playable', () => {
  assert.deepEqual(dataSaverLevels([fullHd, hd], 480), {cap: -1, fixed: 1});
  assert.deepEqual(dataSaverLevels([fullHd], 480), {cap: -1, fixed: 0});
});

test('uses bitrate when a playlist lacks resolution metadata', () => {
  assert.deepEqual(dataSaverLevels([{...sd, height: 0}, {...hd, height: 0}], 480), {cap: 0, fixed: -1});
  assert.deepEqual(dataSaverLevels([], 480), {cap: -1, fixed: -1});
});
