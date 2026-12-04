import { Item, GildedRose } from '@/gilded-rose';

/**
 * Characterization tests: they freeze the current behavior of GildedRose.updateQuality()
 * so that it can be refactored without regressions.
 */
const AGED_BRIE = 'Aged Brie';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';
const BACKSTAGE = 'Backstage passes to a TAFKAL80ETC concert';
const CONJURED = 'Conjured Mana Cake';
const NORMAL = '+5 Dexterity Vest';

function updateOnce(name: string, sellIn: number, quality: number): Item {
  const item = new Item(name, sellIn, quality);
  new GildedRose([item]).updateQuality();
  return item;
}

function expectState(item: Item, sellIn: number, quality: number) {
  expect({ sellIn: item.sellIn, quality: item.quality }).toEqual({ sellIn, quality });
}

describe('Normal item', () => {
  it('loses one quality and one sellIn per day', () => {
    expectState(updateOnce(NORMAL, 10, 20), 9, 19);
  });
  it('loses two quality once past the sell-by date', () => {
    expectState(updateOnce(NORMAL, 0, 20), -1, 18);
  });
  it('keeps degrading twice as fast when already expired', () => {
    expectState(updateOnce(NORMAL, -3, 20), -4, 18);
  });
  it('never has a negative quality', () => {
    expectState(updateOnce(NORMAL, 5, 0), 4, 0);
  });
  it('never has a negative quality once expired', () => {
    expectState(updateOnce(NORMAL, 0, 1), -1, 0);
  });
});

describe('Aged Brie', () => {
  it('gains one quality per day', () => {
    expectState(updateOnce(AGED_BRIE, 10, 20), 9, 21);
  });
  it('gains two quality once past the sell-by date', () => {
    expectState(updateOnce(AGED_BRIE, 0, 20), -1, 22);
  });
  it('never exceeds fifty quality', () => {
    expectState(updateOnce(AGED_BRIE, 10, 50), 9, 50);
  });
  it('never exceeds fifty quality once expired', () => {
    expectState(updateOnce(AGED_BRIE, 0, 49), -1, 50);
  });
});

describe('Sulfuras', () => {
  it('never changes', () => {
    expectState(updateOnce(SULFURAS, 10, 80), 10, 80);
  });
  it('never changes even with a negative sellIn', () => {
    expectState(updateOnce(SULFURAS, -1, 80), -1, 80);
  });
});

describe('Backstage passes', () => {
  it('gain one quality when more than ten days are left', () => {
    expectState(updateOnce(BACKSTAGE, 11, 20), 10, 21);
  });
  it('gain two quality when ten days or less are left', () => {
    expectState(updateOnce(BACKSTAGE, 10, 20), 9, 22);
  });
  it('gain three quality when five days or less are left', () => {
    expectState(updateOnce(BACKSTAGE, 5, 20), 4, 23);
  });
  it('drop to zero after the concert', () => {
    expectState(updateOnce(BACKSTAGE, 0, 20), -1, 0);
  });
  it('never exceed fifty quality', () => {
    expectState(updateOnce(BACKSTAGE, 5, 49), 4, 50);
  });
});

describe('Conjured items', () => {
  it('lose two quality per day', () => {
    expectState(updateOnce(CONJURED, 10, 20), 9, 18);
  });
  it('lose four quality once past the sell-by date', () => {
    expectState(updateOnce(CONJURED, 0, 20), -1, 16);
  });
  it('never have a negative quality', () => {
    expectState(updateOnce(CONJURED, 5, 1), 4, 0);
  });
  it('include any item whose name starts with Conjured', () => {
    expectState(updateOnce('Conjured Dark Blade', 10, 20), 9, 18);
  });
});

describe('Inventory', () => {
  it('updates each item independently', () => {
    const items = [new Item(NORMAL, 10, 20), new Item(AGED_BRIE, 10, 20), new Item(SULFURAS, 10, 80)];
    new GildedRose(items).updateQuality();
    expectState(items[0], 9, 19);
    expectState(items[1], 9, 21);
    expectState(items[2], 10, 80);
  });
  it('degrades a normal item over several days across the sell-by date', () => {
    const item = new Item(NORMAL, 1, 10);
    const shop = new GildedRose([item]);
    shop.updateQuality();
    expectState(item, 0, 9);
    shop.updateQuality();
    expectState(item, -1, 7);
    shop.updateQuality();
    expectState(item, -2, 5);
  });
  it('supports an empty inventory', () => {
    expect(() => new GildedRose([]).updateQuality()).not.toThrow();
  });
});

describe('Invalid input', () => {
  it('rejects an inventory that is not an array', () => {
    expect(() => new GildedRose(null as any)).toThrow();
  });
  it('rejects an inventory containing a non-Item', () => {
    expect(() => new GildedRose([new Item(NORMAL, 1, 1), null as any])).toThrow();
  });
});
