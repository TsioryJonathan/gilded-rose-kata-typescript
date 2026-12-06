import { ItemUpdaterRegistry } from './item-updater-registry';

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

export class GildedRose {
  readonly items: Array<Item>;
  private readonly updaters = new ItemUpdaterRegistry();

  constructor(items: Array<Item> = []) {
    if (items == null) {
      throw new TypeError('items is required');
    }

    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaters.updaterFor(item).update(item);
    }

    return this.items;
  }
}
