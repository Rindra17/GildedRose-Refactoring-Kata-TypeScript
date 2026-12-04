import { BaseItemUpdater } from './base-item-updater';
import { Item } from './item';

export class NormalItemUpdater extends BaseItemUpdater {
  protected updateQualityForTheDay(item: Item): void {
    this.decreaseQuality(item, 1);
  }

  protected updateQualityOnceExpired(item: Item): void {
    this.decreaseQuality(item, 1);
  }
}
