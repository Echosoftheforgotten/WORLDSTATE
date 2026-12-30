# WORLDSTATE

**Copyright (c) 2026 WORLDSTATE. All rights reserved.**

**A world that lives without you.**

WORLDSTATE is a browser-based civilization simulator focused on persistent worlds, citizens, settlements, economies, governance, and evolving history.

## Published application

The repository's existing GitHub Pages workflow publishes the contents of `public/`. The current release artifact is:

- `public/index.html` — deployed, bundled browser application.
- `worldstate.html` — matching standalone release artifact.

These two generated files are currently identical. Keep them synchronized when preparing a release; CI checks this contract. Do not edit the bundled artifact by hand unless repairing a release-only issue.

## Run the published build locally

The generated application can be previewed without installing dependencies:

```bash
python -m http.server 8000 --directory public
```

Then open `http://localhost:8000/` in a browser.

You can also open `worldstate.html` directly. Browser storage and origin rules mean that saves made from a local file, localhost, and the hosted site are separate.

## Source and build status

The repository contains a Vite/React package manifest and configuration, but the current `main` tree does not include the referenced `src/` application source directory. The root development entry `index.html` references `/src/main.tsx`; therefore the Vite development/build commands are not currently self-contained from this checkout.

The Pages deployment is intentionally left on the existing `public/` artifact path so that adding project standards does not disrupt the live deployment. Restore and verify the corresponding source tree before treating `npm run dev` or `npm run build` as a supported workflow.

## World data and browser storage

WORLDSTATE stores world and backup records in IndexedDB and uses localStorage for settings. Browser profile and origin determine where that data is stored. Data is not automatically shared between devices or browser profiles.

Use the application's export/backup feature before clearing browser data, changing browser profile, or moving between the local file, localhost, and hosted website. Exported world files may contain private player-created content; do not attach real exports to public issues.

## Tests

Node.js 22 or later is required for the dependency-free repository checks:

```bash
node --test tests/*.test.cjs
```

GitHub Actions runs the suite on Node.js 22 and 24. It checks the deployed artifact, the standalone release copy, inline bundle syntax, selected storage and safety contracts, and documentation links. It does not replace real-browser simulation testing.

## Policies and documentation

- [Accessibility](ACCESSIBILITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [License and permissions](LICENSE)
- [Documentation hub](docs/README.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Privacy and data](docs/PRIVACY_AND_DATA.md)
- [Known limitations](docs/KNOWN_LIMITATIONS.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Release checklist](docs/RELEASE_CHECKLIST.md)
