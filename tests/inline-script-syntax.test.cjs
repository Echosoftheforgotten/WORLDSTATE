'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];

test('published application has an inline bundle and it parses', () => {
  assert.ok(scripts.length > 0, 'Expected a bundled application script');
  for (let index = 0; index < scripts.length; index++) {
    assert.doesNotThrow(
      () => new vm.Script(scripts[index][2], { filename: `public/index.html:inline-script-${index + 1}` }),
      `Inline script ${index + 1} must parse`
    );
  }
});
