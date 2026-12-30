'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

test('published artifact contains no common hard-coded API-key or private-key patterns', () => {
  assert.doesNotMatch(html, /AIza[0-9A-Za-z_-]{30,}/);
  assert.doesNotMatch(html, /(?:sk_live_|ghp_|github_pat_)[A-Za-z0-9_]{12,}/);
  assert.doesNotMatch(html, /-----BEGIN (?:RSA |EC )?PRIVATE KEY-----/);
});

test('published markup does not use javascript URLs in href or src attributes', () => {
  assert.doesNotMatch(html, /(?:href|src)\s*=\s*["']\s*javascript:/i);
});
