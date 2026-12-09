import assert from 'node:assert/strict';
import test from 'node:test';
import { assignDesks, participants, replayFrames } from './communication-hall-replay.js';

test('hall replay groups independent conversations while retaining every table queue', () => {
  const messages = [
    { seq: 1, table_id: 'first', sender: 'visitor', recipients: ['host-a'] },
    { seq: 2, table_id: 'second', sender: 'visitor', recipients: ['host-b'] },
    { seq: 3, table_id: 'third', sender: 'guest', recipients: ['host-c'] },
    { seq: 4, table_id: 'first', sender: 'host-a', recipients: ['visitor'] },
    { seq: 5, table_id: 'third', sender: 'host-c', recipients: ['guest'] },
    { seq: 6, table_id: 'last', sender: 'host-d', recipients: ['host-e'] },
  ];
  const frames = replayFrames(messages);
  assert.deepEqual(frames.map(frame => frame.map(event => event.seq)), [[1, 3, 6], [2, 5], [4]]);
  for (const frame of frames) {
    const participantsInFrame = frame.flatMap(participants);
    assert.equal(new Set(participantsInFrame).size, participantsInFrame.length);
  }
});

test('assigned desks keep their current slots across frames', () => {
  const first = assignDesks([], ['a', 'b'], ['a', 'b', 'c'], 3);
  assert.deepEqual(first, ['a', 'b', 'c']);
  assert.deepEqual(assignDesks(first, ['b', 'd'], ['a', 'b', 'c', 'd'], 3), ['d', 'b', 'c']);
});
