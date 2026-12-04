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
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item) {
    this.updateQualityForTheDay(item);
    this.decreaseSellIn(item);
    if (item.sellIn < 0) {
      this.updateQualityOnceExpired(item);
    }
  }

  private updateQualityForTheDay(item: Item) {
    if (item.name === AGED_BRIE) {
      this.increaseQuality(item);
    } else if (item.name === BACKSTAGE_PASSES) {
      this.updateBackstagePassQuality(item);
    } else if (item.name !== SULFURAS) {
      this.decreaseQuality(item);
    }
  }

  private updateBackstagePassQuality(item: Item) {
    this.increaseQuality(item);
    if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  private decreaseSellIn(item: Item) {
    if (item.name !== SULFURAS) {
      item.sellIn--;
    }
  }

  private updateQualityOnceExpired(item: Item) {
    if (item.name === AGED_BRIE) {
      this.increaseQuality(item);
    } else if (item.name === BACKSTAGE_PASSES) {
      item.quality = MIN_QUALITY;
    } else if (item.name !== SULFURAS) {
      this.decreaseQuality(item);
    }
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
