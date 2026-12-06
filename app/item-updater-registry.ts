import type { Item } from './gilded-rose';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { ItemCategory } from './item-category';
import type { ItemClassifier } from './item-classifier';
import { NameBasedItemClassifier } from './item-classifier';
import type { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const UPDATERS_BY_CATEGORY: Record<ItemCategory, ItemUpdater> = {
  [ItemCategory.Normal]: new DegradingItemUpdater(1),
  [ItemCategory.Conjured]: new DegradingItemUpdater(2),
  [ItemCategory.AgedBrie]: new AgedBrieUpdater(),
  [ItemCategory.BackstagePass]: new BackstagePassUpdater(),
  [ItemCategory.Sulfuras]: new SulfurasUpdater(),
};

/**
 * Picks the ItemUpdater for an item. It only maps a category to a rule;
 * deciding which category an item belongs to is the classifier's job.
 */
export class ItemUpdaterRegistry {
  constructor(private readonly classifier: ItemClassifier = new NameBasedItemClassifier()) {}

  updaterFor(item: Item): ItemUpdater {
    if (item == null) {
      throw new TypeError('item is required');
    }

    if (item.name == null) {
      throw new TypeError('item name is required');
    }

    return UPDATERS_BY_CATEGORY[this.classifier.classify(item.name)];
  }
}
