# Contributing

Thanks for helping improve WORLDSTATE.

## Before making a change

1. Check existing issues for related work.
2. Describe the simulation or player need being addressed.
3. Preserve compatibility with existing saved worlds or include an explicit migration.
4. Avoid editing generated release artifacts independently; keep the published and standalone copies synchronized.
5. Never commit secrets, personal data, or private world exports.

## Current repository layout

The deployed browser bundle is in `public/index.html`, with a matching `worldstate.html` release copy. The package and Vite configuration are present, but the source tree referenced by the root entry point is not currently included on `main`. Do not assume the Vite development/build workflow is usable until that source is restored.

## Validation

Use Node.js 22 or later:

```bash
node --test tests/*.test.cjs
```

Then serve `public/` locally and test the affected workflow in a real browser. For persistence changes, test world creation, save/load, import/export, and backup handling with non-sensitive test worlds.

## Pull requests

Include a summary, reproduction or validation steps, storage compatibility notes, and browser/accessibility checks. Use synthetic test worlds only.
