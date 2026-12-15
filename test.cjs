const test = require('node:test')
const assert = require('node:assert/strict')
const { normalize, luminance, compare, csv } = require('./core.js')
test('short notation and duplicate colours', () => {
  assert.equal(normalize('AbC'), '#AABBCC')
  assert.deepEqual(compare('fff, #fff; 000000').colours, ['#FFFFFF', '#000000'])
})
test('invalid or transparent colours', () => {
  for (const input of ['red', '#abcd', '##bad', '000000ff']) assert.throws(() => normalize(input))
  assert.throws(() => compare('fff FFFFFF'))
})
test('black, white and red reference values', () => {
  assert.equal(luminance('f00'), 0.2126)
  const { rows } = compare('fff 000')
  assert.equal(rows[0][1].ratio, 21)
  assert.equal(rows[1][0].ratio, 21)
  assert.equal(rows[1][1].ratio, 1)
})
test('decisions use unrounded ratios', () => {
  assert.equal(compare('fff 777').pairs[0].pass, false)
  assert.equal(compare('fff 767676').pairs[0].pass, true)
  assert.equal(compare('fff 777', 3).pairs[0].pass, true)
  const ratio = compare('fff 777').pairs[0].ratio
  assert.equal(compare('fff 777', ratio + 0.000001).pairs[0].pass, false)
})
test('exports each unordered pair only once', () => {
  const result = compare('fff 000 f00 0f0')
  assert.equal(result.pairs.length, 6)
  assert.equal(csv(result).trim().split('\r\n').length, 7)
})
