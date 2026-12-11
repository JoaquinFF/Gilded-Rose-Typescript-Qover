import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  it('lowers sellIn and never lets quality drop below zero for a normal item', () => {
    const gildedRose = new GildedRose([new Item('foo', 0, 0)]);

    const [item] = gildedRose.updateQuality();

    expect(item.name).toBe('foo');
    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });
});
