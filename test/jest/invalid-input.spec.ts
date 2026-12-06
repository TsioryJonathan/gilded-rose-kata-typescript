import { GildedRose, Item } from '@/gilded-rose';

describe('Invalid input', () => {
  it('rejects a null inventory at construction', () => {
    expect(() => new GildedRose(null as unknown as Item[])).toThrow(TypeError);
  });

  it('rejects a null item', () => {
    const app = new GildedRose([null as unknown as Item]);

    expect(() => app.updateQuality()).toThrow(TypeError);
  });

  it('rejects an item without a name', () => {
    const app = new GildedRose([new Item(null as unknown as string, 5, 10)]);

    expect(() => app.updateQuality()).toThrow(TypeError);
  });
});
