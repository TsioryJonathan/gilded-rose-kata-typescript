const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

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

function increaseQuality(item: Item): void {
  if (item.quality < MAX_QUALITY) {
    item.quality += 1;
  }
}

function decreaseQuality(item: Item): void {
  if (item.quality > MIN_QUALITY) {
    item.quality -= 1;
  }
}

function isExpired(item: Item): boolean {
  return item.sellIn < 0;
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (item.name === SULFURAS) {
      return;
    }

    this.updateQualityForTheDay(item);
    item.sellIn -= 1;

    if (isExpired(item)) {
      this.updateQualityOnceExpired(item);
    }
  }

  private updateQualityForTheDay(item: Item): void {
    switch (item.name) {
      case AGED_BRIE:
        increaseQuality(item);
        break;
      case BACKSTAGE_PASSES:
        this.increaseBackstagePassQuality(item);
        break;
      default:
        decreaseQuality(item);
    }
  }

  private updateQualityOnceExpired(item: Item): void {
    switch (item.name) {
      case AGED_BRIE:
        increaseQuality(item);
        break;
      case BACKSTAGE_PASSES:
        item.quality = MIN_QUALITY;
        break;
      default:
        decreaseQuality(item);
    }
  }

  private increaseBackstagePassQuality(item: Item): void {
    increaseQuality(item);

    if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
      increaseQuality(item);
    }

    if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
      increaseQuality(item);
    }
  }
}
