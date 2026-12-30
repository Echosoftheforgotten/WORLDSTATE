'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

test('published artifact has a valid HTML shell and application root', () => {
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html\b[^>]*lang=["']en["']/i);
  assert.match(html, /<meta\s+charset=["']utf-8["']/i);
  assert.match(html, /<meta\s+name=["']viewport["']/i);
  assert.match(html, /<title>\s*WORLDSTATE/i);
  assert.match(html, /<div\s+id=["']root["']\s*><\/div>/i);
});
