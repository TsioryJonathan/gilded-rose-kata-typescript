import type { Item } from './gilded-rose';
import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { ConjuredItemUpdater } from './conjured-item-updater';
import type { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED_PREFIX = 'Conjured';

const DEFAULT_UPDATER = new NormalItemUpdater();
const CONJURED_UPDATER = new ConjuredItemUpdater();
const UPDATERS_BY_NAME = new Map<string, ItemUpdater>([
  [AGED_BRIE, new AgedBrieUpdater()],
  [SULFURAS, new SulfurasUpdater()],
  [BACKSTAGE_PASSES, new BackstagePassUpdater()],
]);

/**
 * Chooses the {@link ItemUpdater} matching an item.
 */
export class ItemUpdaterRegistry {
  updaterFor(item: Item): ItemUpdater {
    if (item == null) {
      throw new TypeError('item is required');
    }

    const updater = UPDATERS_BY_NAME.get(item.name);
    if (updater) {
      return updater;
    }

    return item.name.startsWith(CONJURED_PREFIX) ? CONJURED_UPDATER : DEFAULT_UPDATER;
  }
}
