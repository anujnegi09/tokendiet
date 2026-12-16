# Retro Scratch Notes

## Bugs

- Next.js Cache Components required the dynamic report page to opt out of instant-navigation validation with `instant = false`.
- Local Windows permissions blocked writes to existing `.next` cache files during the first production-build attempt.

## Reversed decisions

- None recorded yet.

## AI mistakes

- A Vitest installation was attempted but could not complete in the current environment; the project uses Node 22's built-in test runner instead, so no extra test dependency was needed.
