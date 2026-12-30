'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

test('published document declares language, viewport, title, and an application root', () => {
  assert.match(html, /<html\b[^>]*lang=["']en["']/i);
  assert.match(html, /<meta\s+name=["']viewport["']/i);
  assert.match(html, /<title>\s*WORLDSTATE/i);
  assert.match(html, /id=["']root["']/i);
});

test('bundled UI includes accessible-name and live-status patterns', () => {
  assert.match(html, /aria-label/);
  assert.match(html, /aria-live/);
});
