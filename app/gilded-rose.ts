export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = item.quality + 1;
  }
}

function decreaseQuality(item: Item): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = item.quality - 1;
  }
}

function updateNormalItem(item: Item): void {
  decreaseQuality(item);
  item.sellIn = item.sellIn - 1;
  if (item.sellIn >= 0) {
    return;
  }
  decreaseQuality(item);
}

function updateAgedBrie(item: Item): void {
  increaseQuality(item);
  item.sellIn = item.sellIn - 1;
  if (item.sellIn >= 0) {
    return;
  }
  increaseQuality(item);
}

function updateBackstagePass(item: Item): void {
  increaseQuality(item);
  if (item.sellIn < 11) {
    increaseQuality(item);
  }
  if (item.sellIn < 6) {
    increaseQuality(item);
  }
  item.sellIn = item.sellIn - 1;
  if (item.sellIn >= 0) {
    return;
  }
  item.quality = item.quality - item.quality;
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];

      if (item.name == 'Sulfuras, Hand of Ragnaros') {
        // Legendary item: sellIn and quality never change.
        continue;
      }
      if (item.name == 'Aged Brie') {
        updateAgedBrie(item);
        continue;
      }
      if (item.name == 'Backstage passes to a TAFKAL80ETC concert') {
        updateBackstagePass(item);
        continue;
      }
      updateNormalItem(item);
    }

    return this.items;
  }
}
