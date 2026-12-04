import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';

export { Item };

export class GildedRose {
  items: Array<Item>;
  private readonly updaterFactory = new ItemUpdaterFactory();

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
