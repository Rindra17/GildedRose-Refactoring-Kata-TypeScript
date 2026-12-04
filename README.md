# Gilded Rose

This is the Gilded Rose kata in TypeScript.

## Getting started

Install dependencies

```sh
npm install
```

## Run the unit tests from the Command-Line

There are two unit test frameworks to choose from, Jest and Mocha.

```sh
npm run test:jest
```

To run all tests in watch mode

```sh
npm run test:jest:watch
```

Mocha

```sh
npm run test:mocha
```


## Run the TextTest fixture from the Command-Line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with number of days as args:
```sh
npx ts-node test/golden-master-text-test.ts 10
```

You should make sure the command shown above works when you execute it in a terminal before trying to use TextTest (see below).


## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for setting up TextTest. You will need to specify the Python executable and interpreter in [config.gr](../texttests/config.gr). Uncomment these lines:

    executable:${TEXTTEST_HOME}/python/texttest_fixture.py
    interpreter:python



## Refactoring notes

Work was done in small steps, each protected by tests:

1. Characterization tests (`test/jest/gilded-rose.spec.ts`) freeze the behavior of the legacy code.
2. A golden master (`test/jest/golden-master.spec.ts`, reference in `test/jest/golden-master.txt`) compares
   thousands of item/day scenarios with the output of the original code. Regenerate it only for an intended
   behavior change: `GOLDEN_UPDATE=1 npx jest test/jest/golden-master.spec.ts`.
3. Constants and helpers were extracted, then `updateQuality` was split into small methods.
4. The conditionals were replaced by polymorphism: `ItemUpdaterFactory` picks an `ItemUpdater`;
   `BaseItemUpdater` is the template of a daily update (quality, sell-in, expired adjustment).
5. Conjured items (`Conjured*`) degrade twice as fast, through `DegradingItemUpdater(2)`.
6. Normal and conjured updaters were merged into `DegradingItemUpdater`, parameterized by its daily rate.
   An invalid inventory (not an array, or containing a non-`Item`) is rejected with an error.

Note: the mocha, vitest and `approvals.spec.ts` samples are the kata's originals and are not maintained here.
