# Architecture

## Published application

The Pages workflow deploys `public/`. The deployed application is a bundled HTML document in `public/index.html`; `worldstate.html` is the matching standalone output. The bundle contains the compiled UI/runtime rather than the editable source modules.

## Browser components

- The UI is delivered as a bundled browser application.
- World records and backups use IndexedDB.
- User settings use localStorage.
- Export/import actions are handled in the browser.
- No application server is required to serve the current static Pages artifact.

## Build-source gap

The repository includes `package.json`, `tsconfig.json`, and `vite.config.ts`, but the referenced `src/` source directory is absent from the current `main` tree. The root `index.html` still points to `/src/main.tsx`. This prevents treating the present checkout as a complete Vite source project until those files are restored.

Do not change the Pages deployment path to a generated `dist/` directory without restoring and validating the source/build pipeline first.
