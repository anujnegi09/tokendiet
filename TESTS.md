# Tests

## Required checks

- `npm run lint`
- `npm run typecheck`
- `npm test`

The cost engine is intentionally isolated under `src/lib/engine/` so unit tests can exercise it without React, network access, or AI credentials.
