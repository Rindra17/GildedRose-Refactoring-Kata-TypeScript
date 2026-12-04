import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { Item } from './item';
import { ItemUpdater } from './item-updater';
import { NormalItemUpdater } from './normal-item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

/**
 * Chooses the ItemUpdater matching an item.
 */
export class ItemUpdaterFactory {
  private readonly defaultUpdater: ItemUpdater = new NormalItemUpdater();
  private readonly byName: { [name: string]: ItemUpdater } = {
    'Aged Brie': new AgedBrieUpdater(),
    'Sulfuras, Hand of Ragnaros': new SulfurasUpdater(),
    'Backstage passes to a TAFKAL80ETC concert': new BackstagePassUpdater(),
  };

  updaterFor(item: Item): ItemUpdater {
    return this.byName.hasOwnProperty(item.name) ? this.byName[item.name] : this.defaultUpdater;
  }
}
