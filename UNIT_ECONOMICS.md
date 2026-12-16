# Unit Economics

## Inputs

- Model input and output token prices come from [`src/lib/data/models.ts`](./src/lib/data/models.ts).
- Usage volume is collected through the intake form.
- Report generation cost is tracked separately from the user's estimated model spend.

## Current limitation

The report store is in-memory. Durable lead and report persistence is required before using these figures for production cohort analysis.
