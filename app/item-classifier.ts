import { ItemCategory } from './item-category';

/**
 * Turns an item name into the category of update rules that apply to it.
 */
export interface ItemClassifier {
  classify(name: string): ItemCategory;
}

const CATEGORY_BY_NAME: Record<string, ItemCategory> = {
  'Aged Brie': ItemCategory.AgedBrie,
  'Sulfuras, Hand of Ragnaros': ItemCategory.Sulfuras,
  'Backstage passes to a TAFKAL80ETC concert': ItemCategory.BackstagePass,
};

const CONJURED_PREFIX = 'Conjured';

/**
 * Name-based classification: the kata only gives us item names to work with.
 */
export class NameBasedItemClassifier implements ItemClassifier {
  classify(name: string): ItemCategory {
    const category = CATEGORY_BY_NAME[name];
    if (category !== undefined) {
      return category;
    }

    return name.startsWith(CONJURED_PREFIX) ? ItemCategory.Conjured : ItemCategory.Normal;
  }
}
