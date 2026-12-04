export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const MIN_QUALITY = 0;
const MAX_QUALITY = 50;
const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name !== AGED_BRIE && item.name !== BACKSTAGE_PASSES) {
        if (item.name !== SULFURAS) {
          this.decreaseQuality(item);
        }
      } else {
        this.increaseQuality(item);
        if (item.name === BACKSTAGE_PASSES) {
          if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
          if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
        }
      }

      if (item.name !== SULFURAS) {
        item.sellIn--;
      }

      if (item.sellIn < 0) {
        if (item.name !== AGED_BRIE) {
          if (item.name !== BACKSTAGE_PASSES) {
            if (item.name !== SULFURAS) {
              this.decreaseQuality(item);
            }
          } else {
            item.quality = MIN_QUALITY;
          }
        } else {
          this.increaseQuality(item);
        }
      }
    }

    return this.items;
  }

  private increaseQuality(item: Item) {
    if (item.quality < MAX_QUALITY) {
      item.quality++;
    }
  }

  private decreaseQuality(item: Item) {
    if (item.quality > MIN_QUALITY) {
      item.quality--;
    }
  }
}
