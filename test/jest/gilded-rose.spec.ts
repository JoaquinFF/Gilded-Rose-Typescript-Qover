import { Item, GildedRose } from '@/gilded-rose';

/**
 * Layer B: readable behaviour tests.
 *
 * Documents the rules of `GildedRoseRequirements.md` and the non-obvious
 * behaviours of the current code. The golden master matrix is the safety net;
 * these tests explain what it protects.
 */

const NORMAL_ITEM = 'foo';
const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const CONJURED = 'Conjured Mana Cake';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const gildedRose = new GildedRose([new Item(name, sellIn, quality)]);
  const [item] = gildedRose.updateQuality();
  return item;
}

describe('Gilded Rose', () => {
  describe('normal item', () => {
    it('lowers sellIn and quality by 1 each day', () => {
      const item = updateOnce(NORMAL_ITEM, 10, 20);

      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(19);
    });

    it('degrades quality twice as fast once the sell date has passed', () => {
      const item = updateOnce(NORMAL_ITEM, 0, 20);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(18);
    });

    it('never lets quality drop below zero', () => {
      expect(updateOnce(NORMAL_ITEM, 5, 0).quality).toBe(0);
    });

    it('lowers sellIn and keeps quality at zero on the sell date', () => {
      const gildedRose = new GildedRose([new Item('foo', 0, 0)]);

      const [item] = gildedRose.updateQuality();

      expect(item.name).toBe('foo');
      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(0);
    });
  });

  describe('Aged Brie', () => {
    it('increases quality by 1 each day', () => {
      expect(updateOnce(AGED_BRIE, 10, 20).quality).toBe(21);
    });

    it('increases quality by 2 once the sell date has passed', () => {
      // Not stated in the requirements: this is how the current code behaves.
      expect(updateOnce(AGED_BRIE, 0, 20).quality).toBe(22);
    });

    it('never increases quality above 50', () => {
      expect(updateOnce(AGED_BRIE, 10, 50).quality).toBe(50);
    });
  });

  describe('Backstage passes', () => {
    it('increase quality by 1 when the concert is more than 10 days away', () => {
      expect(updateOnce(BACKSTAGE_PASS, 11, 20).quality).toBe(21);
    });

    it('increase quality by 2 when the concert is 10 days away or less', () => {
      expect(updateOnce(BACKSTAGE_PASS, 10, 20).quality).toBe(22);
    });

    it('increase quality by 3 when the concert is 5 days away or less', () => {
      expect(updateOnce(BACKSTAGE_PASS, 5, 20).quality).toBe(23);
    });

    it('drop quality to 0 after the concert', () => {
      expect(updateOnce(BACKSTAGE_PASS, 0, 20).quality).toBe(0);
    });

    it('never increase quality above 50', () => {
      expect(updateOnce(BACKSTAGE_PASS, 5, 49).quality).toBe(50);
    });
  });

  describe('Sulfuras', () => {
    it('never changes sellIn or quality', () => {
      const item = updateOnce(SULFURAS, 10, 80);

      expect(item.sellIn).toBe(10);
      expect(item.quality).toBe(80);
    });

    it('never changes sellIn or quality, even past the sell date', () => {
      const item = updateOnce(SULFURAS, -1, 80);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(80);
    });
  });

  describe('Conjured items', () => {
    it('degrade quality by 2 before the sell date', () => {
      const item = updateOnce(CONJURED, 10, 20);

      expect(item.sellIn).toBe(9);
      expect(item.quality).toBe(18);
    });

    it('degrade quality by 4 once the sell date has passed', () => {
      const item = updateOnce(CONJURED, 0, 20);

      expect(item.sellIn).toBe(-1);
      expect(item.quality).toBe(16);
    });

    it('never let quality drop below zero', () => {
      expect(updateOnce(CONJURED, 0, 3).quality).toBe(0);
    });

    it('include any item whose name starts with "Conjured"', () => {
      expect(updateOnce('Conjured Sword', 10, 20).quality).toBe(18);
    });
  });

  describe('current behaviour worth knowing', () => {
    it('matches special items by exact name only', () => {
      expect(updateOnce('Backstage passes to a Metallica concert', 5, 20).quality).toBe(19);
    });

    it('does not clamp quality that is already above 50', () => {
      expect(updateOnce(NORMAL_ITEM, 10, 80).quality).toBe(79);
      expect(updateOnce(AGED_BRIE, 10, 51).quality).toBe(51);
    });
  });
});
