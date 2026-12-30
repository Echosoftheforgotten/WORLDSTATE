# FAQ

## Where is the live build published from?
The existing Pages workflow publishes the `public/` directory. The deployed entry point is `public/index.html`.

## Can I run the app without npm?
Yes. Serve the published artifact with Python's local HTTP server or open `worldstate.html` directly.

## Where are worlds saved?
World data and backups are stored in browser IndexedDB; settings use localStorage. Storage belongs to the browser profile and origin.

## Why does a world appear missing on another device?
Browser storage is not automatic cloud sync. Different devices, browser profiles, and origins have separate storage.

## Can I run the Vite development server?
The package and Vite configuration exist, but the application source directory referenced by the root `index.html` is absent from the current `main` tree. Restore that source before relying on the Vite dev/build scripts.
