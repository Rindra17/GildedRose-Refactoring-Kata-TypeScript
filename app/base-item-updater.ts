import { Item } from './item';
import { ItemUpdater } from './item-updater';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

/**
 * Template of a daily update: the quality changes, the sell-in date decreases,
 * then an expired item gets a second quality adjustment.
 * Subclasses only define how their quality evolves.
 */
export abstract class BaseItemUpdater implements ItemUpdater {
  update(item: Item): void {
    this.updateQualityForTheDay(item);
    item.sellIn--;
    if (item.sellIn < 0) {
      this.updateQualityOnceExpired(item);
    }
  }

  protected abstract updateQualityForTheDay(item: Item): void;

  protected abstract updateQualityOnceExpired(item: Item): void;

  protected increaseQuality(item: Item): void {
    item.quality = Math.min(MAX_QUALITY, item.quality + 1);
  }

  protected decreaseQuality(item: Item, amount: number): void {
    item.quality = Math.max(MIN_QUALITY, item.quality - amount);
  }

  protected resetQuality(item: Item): void {
    item.quality = MIN_QUALITY;
  }
}
