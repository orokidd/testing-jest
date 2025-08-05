const math = require('./math');

test('adds 2 + 3 to equal 5', () => {
  expect(math.add(2, 3)).toBe(5);
});

test('10 subtracted by 5 equal to 5', () => {
  expect(math.subtract(10, 5)).toBe(5);
});

test('10 subtracted by 5 is not 7', () => {
  expect(math.subtract(10, 5)).not.toBe(7);
});

test('object assignment', () => {
  const data = {one: 1};
  data.two = 2; // assign a new key to data object
  expect(data).toEqual({one: 1, two: 2});
});

test('two plus two', () => {
  const value = 2 + 2;
  expect(value).toBeGreaterThan(3);
  expect(value).toBeGreaterThanOrEqual(3.5);
  expect(value).toBeLessThan(5);
  expect(value).toBeLessThanOrEqual(4.5);
});