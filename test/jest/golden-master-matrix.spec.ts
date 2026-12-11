import { Item, GildedRose } from '@/gilded-rose';

/**
 * Layer A: golden master matrix.
 *
 * Runs every combination of name × sellIn × quality through one day and
 * snapshots the result, so any behaviour change shows up as a snapshot diff.
 * Values sit on the branch boundaries of `updateQuality`.
 */

const NAMES: readonly string[] = [
  'foo',
  'Aged Brie',
  'Backstage passes to a TAFKAL80ETC concert',
  'Sulfuras, Hand of Ragnaros',
  'Conjured Mana Cake',
  // Near-misses: special rules match exact names only.
  'Backstage passes to a Metallica concert',
  'aged brie',
];

// Expired, expires today, last day, and both sides of the `< 6` and `< 11` thresholds.
const SELL_IN_VALUES: readonly number[] = [-1, 0, 1, 5, 6, 10, 11];

// Negative input, floor at 0, double decrease to 0, the 50 cap, above-cap input, Sulfuras.
const QUALITY_VALUES: readonly number[] = [-1, 0, 1, 2, 48, 49, 50, 51, 80];

function buildItems(): Item[] {
  return NAMES.flatMap((name) =>
    SELL_IN_VALUES.flatMap((sellIn) =>
      QUALITY_VALUES.map((quality) => new Item(name, sellIn, quality)),
    ),
  );
}

function formatCase(input: Item, output: Item): string {
  return `${input.name} | sellIn ${input.sellIn} | quality ${input.quality}`
    + ` -> sellIn ${output.sellIn} | quality ${output.quality}`;
}

describe('Gilded Rose golden master matrix', () => {
  it('characterizes one day for every name × sellIn × quality combination', () => {
    const inputs = buildItems().map((item) => new Item(item.name, item.sellIn, item.quality));
    const gildedRose = new GildedRose(buildItems());

    const outputs = gildedRose.updateQuality();

    const table = inputs.map((input, index) => formatCase(input, outputs[index])).join('\n');
    expect(table).toMatchSnapshot();
  });

  it('returns an empty list when created without items', () => {
    const gildedRose = new GildedRose();

    expect(gildedRose.updateQuality()).toEqual([]);
  });
});
