const test = require('node:test');
const assert = require('node:assert/strict');
const { priceFrom } = require('./utils');
test('extracts common South African Rand prices', () => {
  assert.equal(priceFrom('PPC cement R95.00 each'), 95);
  assert.equal(priceFrom('Special R1 299,99 while stocks last'), 1299.99);
});
test('does not invent a price', () => assert.equal(priceFrom('Price on request'), null));
