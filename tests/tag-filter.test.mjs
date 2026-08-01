import assert from 'node:assert/strict';
import test from 'node:test';
import {
  matchesSelectedTags,
  toggleSelectedTag
} from '../src/routes/_atlas/tag-filter.js';

test('no selected tags matches every specimen', () => {
  assert.equal(matchesSelectedTags(['Button', 'Motion'], []), true);
  assert.equal(matchesSelectedTags([], []), true);
});

test('multiple selected tags use intersection matching', () => {
  const specimenTags = ['Button', 'Motion', 'Accessible'];

  assert.equal(matchesSelectedTags(specimenTags, ['Button']), true);
  assert.equal(matchesSelectedTags(specimenTags, ['Button', 'Motion']), true);
  assert.equal(matchesSelectedTags(specimenTags, ['Button', 'Navigation']), false);
});

test('tag toggling adds and removes tags without mutating the current selection', () => {
  const initial = ['Button'];
  const added = toggleSelectedTag(initial, 'Motion');
  const removed = toggleSelectedTag(added, 'Button');

  assert.deepEqual(initial, ['Button']);
  assert.deepEqual(added, ['Button', 'Motion']);
  assert.deepEqual(removed, ['Motion']);
});

test('toggling an existing tag removes every duplicate occurrence', () => {
  assert.deepEqual(toggleSelectedTag(['Button', 'Motion', 'Button'], 'Button'), ['Motion']);
});
