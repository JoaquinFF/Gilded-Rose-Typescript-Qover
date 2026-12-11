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

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_RATE_DAYS = 10;
const BACKSTAGE_TRIPLE_RATE_DAYS = 5;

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

function isExpired(item: Item): boolean {
  return item.sellIn < 0;
}

function updateNormalItem(item: Item): void {
  decreaseQuality(item);
  item.sellIn = item.sellIn - 1;
  if (isExpired(item)) {
    decreaseQuality(item);
  }
}

function updateAgedBrie(item: Item): void {
  increaseQuality(item);
  item.sellIn = item.sellIn - 1;
  if (isExpired(item)) {
    increaseQuality(item);
  }
}

function updateBackstagePass(item: Item): void {
  increaseQuality(item);
  if (item.sellIn <= BACKSTAGE_DOUBLE_RATE_DAYS) {
    increaseQuality(item);
  }
  if (item.sellIn <= BACKSTAGE_TRIPLE_RATE_DAYS) {
    increaseQuality(item);
  }
  item.sellIn = item.sellIn - 1;
  if (isExpired(item)) {
    item.quality = MIN_QUALITY;
  }
}

function updateSulfuras(_item: Item): void {
  // Legendary item: sellIn and quality never change.
}

type UpdateRule = (item: Item) => void;

function ruleFor(item: Item): UpdateRule {
  if (item.name === AGED_BRIE) return updateAgedBrie;
  if (item.name === BACKSTAGE_PASS) return updateBackstagePass;
  if (item.name === SULFURAS) return updateSulfuras;
  return updateNormalItem;
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      const update = ruleFor(item);
      update(item);
    }

    return this.items;
  }
}
