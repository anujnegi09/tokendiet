# Architecture

## Boundaries

- `src/app/` contains pages, route handlers, and request-facing behavior.
- `src/components/` contains reusable React UI.
- `src/lib/engine/` contains pure pricing, savings-lever, and tier functions.
- `src/lib/data/` contains model pricing and product tier data with source links.
- `src/lib/schemas.ts` contains request validation contracts.

The cost engine must not import React, perform network requests, or call AI providers.
