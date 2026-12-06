import { ItemCategory } from '@/item-category';
import { NameBasedItemClassifier } from '@/item-classifier';

describe('NameBasedItemClassifier', () => {
  const classifier = new NameBasedItemClassifier();

  it.each([
    ['Aged Brie', ItemCategory.AgedBrie],
    ['Sulfuras, Hand of Ragnaros', ItemCategory.Sulfuras],
    ['Backstage passes to a TAFKAL80ETC concert', ItemCategory.BackstagePass],
    ['+5 Dexterity Vest', ItemCategory.Normal],
    ['Elixir of the Mongoose', ItemCategory.Normal],
    ['Conjured Mana Cake', ItemCategory.Conjured],
    ['Conjured Elixir of the Mongoose', ItemCategory.Conjured],
  ])('classifies %s as %s', (name, expected) => {
    expect(classifier.classify(name)).toBe(expected);
  });

  it('falls back to Normal for an unknown name', () => {
    expect(classifier.classify('Something the shop has never seen')).toBe(ItemCategory.Normal);
  });
});
