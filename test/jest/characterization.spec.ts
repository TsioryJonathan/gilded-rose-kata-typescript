import { GildedRose, Item } from '@/gilded-rose';

const NORMAL = '+5 Dexterity Vest';
const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();
  return item;
}

function expectState(item: Item, sellIn: number, quality: number): void {
  expect({ sellIn: item.sellIn, quality: item.quality }).toEqual({ sellIn, quality });
}

describe('Gilded Rose — frozen behavior', () => {
  describe('normal items', () => {
    it('loses one quality and one sellIn day per update', () => {
      expectState(updateOnce(NORMAL, 10, 20), 9, 19);
    });

    it('loses two quality once the sell-by date has passed', () => {
      expectState(updateOnce(NORMAL, 0, 20), -1, 18);
      expectState(updateOnce(NORMAL, -5, 20), -6, 18);
    });

    it('never goes below zero quality', () => {
      expectState(updateOnce(NORMAL, 5, 0), 4, 0);
      expectState(updateOnce(NORMAL, 0, 1), -1, 0);
      expectState(updateOnce(NORMAL, -1, 0), -2, 0);
    });
  });

  describe('aged brie', () => {
    it('gains one quality per update', () => {
      expectState(updateOnce(AGED_BRIE, 5, 10), 4, 11);
    });

    it('gains two quality once expired', () => {
      expectState(updateOnce(AGED_BRIE, 0, 10), -1, 12);
    });

    it('never exceeds fifty quality', () => {
      expectState(updateOnce(AGED_BRIE, 5, 50), 4, 50);
      expectState(updateOnce(AGED_BRIE, 0, 49), -1, 50);
      expectState(updateOnce(AGED_BRIE, -1, 50), -2, 50);
    });
  });

  describe('sulfuras', () => {
    it('is legendary and never changes', () => {
      expectState(updateOnce(SULFURAS, 0, 80), 0, 80);
      expectState(updateOnce(SULFURAS, -1, 80), -1, 80);
    });
  });

  describe('backstage passes', () => {
    it('gains one quality when more than ten days remain', () => {
      expectState(updateOnce(BACKSTAGE, 15, 20), 14, 21);
      expectState(updateOnce(BACKSTAGE, 11, 20), 10, 21);
    });

    it('gains two quality with ten days or fewer', () => {
      expectState(updateOnce(BACKSTAGE, 10, 20), 9, 22);
      expectState(updateOnce(BACKSTAGE, 6, 20), 5, 22);
    });

    it('gains three quality with five days or fewer', () => {
      expectState(updateOnce(BACKSTAGE, 5, 20), 4, 23);
      expectState(updateOnce(BACKSTAGE, 1, 20), 0, 23);
    });

    it('drops to zero quality after the concert', () => {
      expectState(updateOnce(BACKSTAGE, 0, 20), -1, 0);
      expectState(updateOnce(BACKSTAGE, -1, 20), -2, 0);
    });

    it('never exceeds fifty quality', () => {
      expectState(updateOnce(BACKSTAGE, 15, 50), 14, 50);
      expectState(updateOnce(BACKSTAGE, 10, 49), 9, 50);
      expectState(updateOnce(BACKSTAGE, 5, 48), 4, 50);
    });
  });

  describe('conjured items', () => {
    it('loses two quality per update', () => {
      expectState(updateOnce(CONJURED, 10, 20), 9, 18);
    });

    it('loses four quality once past the sell-by date', () => {
      expectState(updateOnce(CONJURED, 0, 20), -1, 16);
      expectState(updateOnce(CONJURED, -3, 20), -4, 16);
    });

    it('never goes below zero quality', () => {
      expectState(updateOnce(CONJURED, 5, 1), 4, 0);
      expectState(updateOnce(CONJURED, 5, 0), 4, 0);
      expectState(updateOnce(CONJURED, 0, 3), -1, 0);
    });

    it('treats any name starting with Conjured as conjured', () => {
      expectState(updateOnce('Conjured Elixir of the Mongoose', 5, 10), 4, 8);
    });
  });

  describe('inventory', () => {
    it('updates every item independently', () => {
      const items = [new Item(NORMAL, 10, 20), new Item(AGED_BRIE, 2, 0), new Item(SULFURAS, 0, 80)];

      new GildedRose(items).updateQuality();

      expectState(items[0], 9, 19);
      expectState(items[1], 1, 1);
      expectState(items[2], 0, 80);
    });

    it('degrades an item over several days across the sell-by date', () => {
      const item = new Item(NORMAL, 2, 10);
      const app = new GildedRose([item]);

      app.updateQuality();
      app.updateQuality();
      expectState(item, 0, 8);

      app.updateQuality();
      expectState(item, -1, 6);
    });

    it('supports an empty inventory', () => {
      expect(new GildedRose().updateQuality()).toEqual([]);
    });

    it('returns the items it was given', () => {
      const items = [new Item(NORMAL, 5, 10)];
      expect(new GildedRose(items).updateQuality()).toBe(items);
    });
  });
});
