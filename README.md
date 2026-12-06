# Gilded Rose — TypeScript

TypeScript version of the [Gilded Rose refactoring kata](GildedRoseRequirements.md).
`Item` is kept untouched, as the exercise requires; only `GildedRose` is refactored.

## Getting started

```sh
npm install
npm test
```

Run a single suite:

```sh
npx jest test/jest/characterization.spec.ts
```

Type-check the project:

```sh
npm run compile
```

Print the inventory over a number of days:

```sh
npx ts-node test/golden-master-text-test.ts 10
```

## Behaviour is covered first

- `test/jest/characterization.spec.ts` freezes the rules for normal items, Aged Brie, Sulfuras,
  backstage passes and conjured items.
- `test/jest/golden-master.spec.ts` replays 3690 item scenarios over three days and compares the whole
  trace with `test/resources/golden-master.txt`. To regenerate the reference after an intended behaviour
  change, run `UPDATE_GOLDEN=1 npx jest golden-master`.

## Design

- `GildedRose.updateQuality()` only delegates: for each item, `ItemUpdaterRegistry` picks an
  `ItemUpdater` and applies it.
- `ItemClassifier` (implemented by `NameBasedItemClassifier`) turns a name into an `ItemCategory`.
  Name parsing, including the `Conjured` prefix, lives there and nowhere else.
- `ItemUpdaterRegistry` maps a category to its rule; it does not know any item name.
- `BaseItemUpdater` holds the shared daily template (update quality, decrease `sellIn`, adjust once
  expired) and the 0–50 quality bounds. Subclasses only define how quality evolves.
- One updater per behaviour: `DegradingItemUpdater` (normal and conjured items, with a daily rate of 1
  or 2), `AgedBrieUpdater`, `BackstagePassUpdater` and `SulfurasUpdater`.
- Items whose name starts with `Conjured` degrade twice as fast.
- A new item type is added by adding a category, a classifier rule and an updater registration.
- A `null` inventory, a `null` item or an item without a name is rejected with a `TypeError`.
