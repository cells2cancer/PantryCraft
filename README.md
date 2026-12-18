# Pantry Craft

What's in the house, what you can cook with it, and what it costs. A Windows app that works on its own, plus an optional server that keeps every PC and phone at home the same.

- `main/` runs the app and the server: storage (one SQLite file and a photo folder), syncing, imports, backups
- `ui/core/` is the thinking: reading ingredient lines, matching them to the pantry, prices, planning
- `ui/` is the screens, shared by the app and by phones through the server
- `docs/` holds the guide
- `npm test` checks matching, costs and syncing. `npm run dist` builds both installers.
