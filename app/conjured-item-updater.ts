import { BaseItemUpdater } from './base-item-updater';
import { Item } from './item';

export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item, 2);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item, 2);
  }
}
