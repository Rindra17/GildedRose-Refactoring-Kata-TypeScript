import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { Item } from './item';
import { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

const CONJURED_PREFIX = 'Conjured';

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  private readonly defaultUpdater: ItemUpdater = new DegradingItemUpdater(1);
  private readonly conjuredUpdater: ItemUpdater = new DegradingItemUpdater(2);
  private readonly byName: { [name: string]: ItemUpdater } = {
    'Aged Brie': new AgedBrieUpdater(),
    'Sulfuras, Hand of Ragnaros': new SulfurasUpdater(),
    'Backstage passes to a TAFKAL80ETC concert': new BackstagePassUpdater(),
  };

  updaterFor(item: Item): ItemUpdater {
    if (this.byName.hasOwnProperty(item.name)) {
      return this.byName[item.name];
    }
    return item.name.indexOf(CONJURED_PREFIX) === 0 ? this.conjuredUpdater : this.defaultUpdater;
  }
}
