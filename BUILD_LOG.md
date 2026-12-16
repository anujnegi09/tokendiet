# Build Log

## 2026-12-16 — Initial foundation

**Goal:** Establish the TokenDiet product structure and automated quality checks.

**Changes:** Added the intake flow, report routes, pure cost engine, model/tier data, validation schemas, CI workflow, and root project documentation.

**Validation:** `npm run lint`, `npm run typecheck`, and `npm test` pass locally. The engine suite covers cost calculation, saving levers, percentages, and tier recommendation. The production build completed successfully before this documentation pass.

**Notes:** Report storage is currently in-process memory; durable persistence is a follow-up backend step.
