# Known limitations

- The current repository checkout lacks the `src/` directory referenced by the root Vite entry point. The checked-in Pages artifact can be previewed, but the Vite development/build workflow is not self-contained.
- The live Pages workflow publishes the checked-in `public/` build artifact rather than building it from source.
- Worlds and backups are browser-local and are not automatically synchronized between devices or profiles.
- Browser storage can be cleared, restricted, or run out of quota.
- The large bundled HTML artifact is difficult to review and maintain compared with the original source modules.
- Automated tests cover selected artifact and repository contracts, not every simulation interaction or browser environment.
- Dynamic dashboards, citizen tables, and event views require ongoing assistive-technology testing.
