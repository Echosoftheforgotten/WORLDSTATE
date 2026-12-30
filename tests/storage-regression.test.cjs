'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

test('published bundle retains world and backup IndexedDB stores', () => {
  assert.match(html, /indexedDB\.open\(DB_NAME/);
  assert.match(html, /STORE_WORLDS/);
  assert.match(html, /STORE_BACKUPS/);
  assert.match(html, /localStorage\.getItem\(SETTINGS_KEY\)/);
  assert.match(html, /localStorage\.setItem\(SETTINGS_KEY/);
});
