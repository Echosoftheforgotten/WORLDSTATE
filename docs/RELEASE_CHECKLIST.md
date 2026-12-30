# Release checklist

- [ ] Confirm the intended application build and release notes.
- [ ] Run `node --test tests/*.test.cjs` on Node.js 22 and 24.
- [ ] Confirm `public/index.html` and `worldstate.html` are synchronized.
- [ ] Preview the `public/` directory in a local browser.
- [ ] Test world creation, load, import/export, and backup handling.
- [ ] Confirm existing worlds remain compatible or document a migration.
- [ ] Check keyboard use, screen-reader feedback, zoom, and narrow layouts.
- [ ] Review generated files for credentials, private data, and accidental debug output.
- [ ] Verify GitHub Pages deployment after publishing.
