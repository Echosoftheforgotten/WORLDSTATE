# Troubleshooting

## The page does not load
Use the published Pages site or serve the `public/` directory locally. Check the browser console for errors and confirm the deployed artifact is present.

## A world is missing
Open the app in the same browser profile and origin where the world was created. File URLs, localhost, and the hosted website use separate browser storage.

## Import or export fails
Use a valid world backup created by the application. Keep a copy of the original export and try with a smaller test world.

## Vite commands fail
The package files are present, but the current `main` tree lacks the `src/` directory referenced by the root HTML entry point. Use the checked-in `public/` artifact until the application source is restored.

## Report a reproducible issue
Use the Bug report template and include browser details, version/build, expected result, actual result, and steps. Do not attach a real private world export.
