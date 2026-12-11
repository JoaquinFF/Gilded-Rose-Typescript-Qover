# Project guidelines

Gilded Rose Refactoring Kata (TypeScript). 
Requirements: `GildedRoseRequirements.md`.
Run tests with `yarn test:jest` (Jest only).

## Constraints
- Do not modify the `Item` class or the `items` property.
- Do not change existing behaviour while refactoring; the characterization tests are the source of truth.
- Never update snapshots unless explicitly asked. The Conjured step will change the golden master on purpose: stop and show the expected diff first.
- Do not change `tsconfig.json`. No new dependencies. No git commits: propose a commit message instead.

## Workflow
1. Replace the placeholder `fixme` test in `gilded-rose.spec.ts` with real tests.
2. Add characterization tests until `app/gilded-rose.ts` has full branch coverage.
3. Refactor `updateQuality`.
4. Add Conjured support.

- One small step at a time. Run the tests, show the diff, then stop.
- Prefer simple designs; no abstractions without a current need.
- If a requirement is ambiguous, ask.

## Style
- No `any`, explicit return types, named constants instead of magic numbers.