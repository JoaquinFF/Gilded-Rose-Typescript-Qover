# Gilded Rose — TypeScript refactoring kata

**Summary**

- Refactored `updateQuality` into one small function per item type and added **Conjured** items ([requirements](GildedRoseRequirements.md)).
- Tests first: a golden master that locks the original behaviour, plus readable tests per rule. Then small refactoring steps, then Conjured with TDD.
- Key decisions: an item is Conjured if its name starts with `Conjured`; it loses 2 quality per day, 4 after the sell date.
- Run it: `npm install && npm test`.

The starting code is the TypeScript version of Emily Bache's [GildedRose-Refactoring-Kata](https://github.com/emilybache/GildedRose-Refactoring-Kata) (first commit of this repo, unchanged).

## Requirements and installation

Tested with Node 22, npm 10 and Yarn 1.22.

```sh
npm install        # or: yarn install
```

## Running

```sh
npm test                   # or: yarn test — all tests + coverage (same as test:jest)
npm run test:jest:watch    # watch mode
npx ts-node test/golden-master-text-test.ts 10   # print the inventory for 10 days
```

## Approach

Every step is a separate commit, so `git log` tells the story.

1. **Only Jest.** The kata ships Jest, Mocha and Vitest. I kept Jest.
2. **Lock the current behaviour before touching it.**
   - `golden-master-matrix.spec.ts`: every combination of 7 names, 7 `sellIn` and 9 `quality` values (441 cases), one day each, saved as a text snapshot. The values sit on the edges of each `if` in the original code, and this test alone reaches 100 % branch coverage.
   - `gilded-rose.spec.ts`: one readable test per rule, so the rules can be read as documentation.
   - The kata's own 30-day approval test stays.
3. **Refactor in small steps**: guard clauses, quality helpers, one function per item type, `ruleFor`, named constants. Tests after every step, with snapshots locked (`--ci`).
4. **Conjured with TDD**: failing tests first, then the minimal code. The snapshots were updated on purpose in that commit; only the Conjured rows changed.

I also ran two ad-hoc checks that are not part of the repo: after each refactoring step I compared the output of the old and new code over a wide range of inputs, and on the final code I broke each rule by hand (43 small changes) to confirm the tests catch every one.

## Design decisions

```ts
function ruleFor(item: Item): UpdateRule {
  if (item.name === AGED_BRIE) return updateAgedBrie;
  if (item.name === BACKSTAGE_PASS) return updateBackstagePass;
  if (item.name === SULFURAS) return updateSulfuras;
  if (item.name.startsWith(CONJURED_PREFIX)) return updateConjuredItem;
  return updateNormalItem;
}
```

| Decision                                         | Discarded alternative                  | Why                                                                                       |
| ------------------------------------------------ | -------------------------------------- | ----------------------------------------------------------------------------------------- |
| One function per item type                       | One class per type behind an interface | Same result with less code.                                                               |
| Plain `if` chain in `ruleFor`                    | A `Record` from name to rule           | Easier to read with 4 types, and Conjured matches a prefix, not an exact name.            |
| Quality helpers stop at 0 and 50 but don't clamp | `Math.min` / `Math.max`                | The original code never corrects an out-of-range value (a normal item at 80 goes to 79). |
| `Item` and `items` unchanged                     | —                                      | Required by the kata.                                                                     |

## Assumptions

- **Conjured**: any name starting with `Conjured` (case-sensitive). −2 per day, −4 after the sell date, never below 0.
- **Combined names** such as `Conjured Aged Brie` are not in the requirements, so I didn't test them. With the prefix rule they behave as Conjured.
- **Kept from the original code**: Aged Brie gains +2 per day after the sell date; special items match by exact name; quality above 50 is not clamped.
- **Small differences from the original**, only for inputs that can't happen in practice: names compared with `===` instead of `==`, Backstage limits written as `<= 10` / `<= 5`, and expired Backstage set to `0` directly. They only differ for non-string names, decimal `sellIn` or `NaN` quality.

## Known issues (inherited from the kata)

These come unchanged from the original kata (see the first commit, `package.json`). I didn't introduce them, and I documented them instead of fixing them to keep the scope on the exercise.

- `npm run compile` / `yarn compile` fails on third-party typings and leaves `.js` files next to the sources.
- After that, the tests fail with "Multiple configurations found" until those generated files are deleted.
- The original `pretest` script (`rimraf app/**/*.js test/**/*.js`) is meant to delete them but does nothing: rimraf 4 needs `--glob`. The tests don't need `compile`.

## What I would do with more time

- Fix the `pretest` script and make `compile` pass.
- Ask the business about combined Conjured names and about out-of-range quality.
- Add a mutation-testing tool (e.g. Stryker) instead of the manual check.

## Use of AI

I used Claude Code as a pair programmer, with the rules in [CLAUDE.md](CLAUDE.md): small steps, tests after each one, no snapshot updates or commits without me.

- It proposed each step, wrote code and tests, and ran the checks.
- I chose the steps, decided the open questions (how Conjured works), reviewed every diff and made every commit.
- I changed several of its proposals: for example, I replaced a lookup map with the plain `if` chain and removed tests for cases the requirements don't cover.

## Folder structure

```
app/gilded-rose.ts                      # Item (unchanged) and the update rules
test/golden-master-text-test.ts         # original fixture, prints the inventory per day
test/jest/golden-master-matrix.spec.ts  # golden master matrix
test/jest/gilded-rose.spec.ts           # readable tests, one per rule
test/jest/approvals.spec.ts             # original approval tests (incl. 30 days)
```
