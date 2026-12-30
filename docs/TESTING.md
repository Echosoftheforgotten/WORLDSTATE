# Testing

## Automated checks

Install Node.js 22 or later and run:

```bash
node --test tests/*.test.cjs
```

The dependency-free suite checks the deployed HTML shell, checks that `worldstate.html` matches `public/index.html`, parses the bundled inline script, verifies selected IndexedDB/localStorage persistence contracts, checks basic accessibility/document metadata, and validates documentation links.

GitHub Actions runs the same tests on Node.js 22 and 24. The workflow intentionally does not run Vite build commands because the source directory referenced by the current root entry point is missing from the repository tree.

## Manual checks

Serve `public/` locally and test the released build in a real browser. Use a non-sensitive test world for save/load/import/export checks.

Automated tests cannot prove that every simulation action, browser storage scenario, or assistive-technology workflow works.
