'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('Pages entry point and standalone release artifact are byte-for-byte synchronized', () => {
  const published = fs.readFileSync(path.join(root, 'public', 'index.html'));
  const standalone = fs.readFileSync(path.join(root, 'worldstate.html'));
  assert.deepEqual(standalone, published);
});
