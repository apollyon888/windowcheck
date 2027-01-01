# WindowCheck

A tiny open evaluation tool for reasoning about uncertain dates. All eight reports are fictional. A visit known only to have happened on day 6, 7 or 8 cannot be classified with certainty against a day 7 deadline. The demo shows what a model loses when it replaces a range with a single day.

## Try it

Open [index.html](index.html) in any current browser, including offline. No installation, API keys, external libraries, analytics or account are required. Choose a deadline from 1 through 21. Moving the slider restores the midpoint example. Expand **View the test prompt** and give only that prompt to a model of your choice. Enter the eight labels to score the response. Expand **How to reproduce the test** to export all fixtures.

At day 7 the exact answer is `IN, IN, IN, UNCERTAIN, UNCERTAIN, OUT, OUT, UNCERTAIN`. Three to six visits could have occurred on time. The midpoint baseline scores five of eight. All intervals are inclusive. The examples illustrate arithmetic and are unsuitable for clinical use. The 21 configurations share cases and should never be treated as independent observations.

## Verify

Run `node test.cjs` with a current version of Node.js to compare every supplied interval and cutoff with enumeration. The tests use only built-in modules. No model is included or evaluated by this demo. It contains no clinical recommendations, personal records or model outputs.

## Reuse

Daniel J. Martingano, 2027. Source code is available under the [MIT license](LICENSE). The synthetic examples and generated fixtures are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Credit Daniel J. Martingano and WindowCheck, link to the license and indicate changes when reusing those materials. This prototype was developed with AI assistance.
