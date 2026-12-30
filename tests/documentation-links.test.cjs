'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

test('documentation hub links resolve to repository files', () => {
  const hub = fs.readFileSync(path.join(root, 'docs/README.md'), 'utf8');
  const links = [...hub.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1]);
  assert.ok(links.length >= 8);
  for (const link of links) {
    if (/^[a-z]+:\/\//i.test(link) || link.startsWith('#')) continue;
    const target = path.resolve(root, 'docs', link.split('#')[0]);
    assert.ok(target.startsWith(root + path.sep), `Link escapes repository: ${link}`);
    assert.ok(fs.existsSync(target), `Broken documentation link: ${link}`);
  }
});
