import { readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import { Item, GildedRose } from '@/gilded-rose';

/**
 * Golden master: compares the evolution of many items over several days
 * with a reference output generated from the original code.
 *
 * To regenerate the reference (only when a behavior change is intended):
 * GOLDEN_UPDATE=1 npx jest test/jest/golden-master.spec.ts
 */
const NAMES = [
  '+5 Dexterity Vest',
  'Aged Brie',
  'Sulfuras, Hand of Ragnaros',
  'Backstage passes to a TAFKAL80ETC concert',
];
const DAYS = 3;
const REFERENCE = join(__dirname, 'golden-master.txt');

function format(item: Item): string {
  return `${item.name}, ${item.sellIn}, ${item.quality}`;
}

function simulateOne(name: string, sellIn: number, quality: number): string {
  const item = new Item(name, sellIn, quality);
  const shop = new GildedRose([item]);
  let line = format(item);
  for (let day = 1; day <= DAYS; day++) {
    shop.updateQuality();
    line += ' -> ' + format(item);
  }
  return line + '\n';
}

function simulate(): string {
  let out = '';
  for (const name of NAMES) {
    for (let sellIn = -5; sellIn <= 15; sellIn++) {
      for (let quality = 0; quality <= 50; quality++) {
        out += simulateOne(name, sellIn, quality);
      }
    }
  }
  return out;
}

describe('Golden master', () => {
  it('matches the reference behavior', () => {
    const actual = simulate();
    if (process.env.GOLDEN_UPDATE === '1') {
      writeFileSync(REFERENCE, actual);
    }
    expect(actual).toBe(readFileSync(REFERENCE, 'utf8'));
  });
});
