import { test } from 'node:test';
import assert from 'node:assert/strict';
import { versionLabel } from '../src/version-label.js';

test('formats a version without a sha', () => {
  assert.equal(versionLabel('1.2.3'), 'v1.2.3');
});

test('trims the sha to seven characters', () => {
  assert.equal(versionLabel('1.2.3', 'abcdef0123456789'), 'v1.2.3+abcdef0');
});

test('rejects a malformed version', () => {
  assert.throws(() => versionLabel('1.2'), /invalid version/);
});
