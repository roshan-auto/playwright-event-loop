// Demonstrates draining of microtask queue before macrotasks
const { test, expect } = require('@playwright/test');

test('Event loop clears all microtasks before macrotask', async () => {
  const logs = [];

  setTimeout(() => logs.push('Timeout callback'), 0);

  Promise.resolve().then(() => logs.push('Promise 1'));
  Promise.resolve().then(() => logs.push('Promise 2'));
  Promise.resolve().then(() => logs.push('Promise 3'));

  // Wait for both microtasks and macrotasks
  await new Promise(res => setTimeout(res, 10));

  console.log(logs);

  // All promise callbacks must run before timeout
  expect(logs).toEqual([
    'Promise 1',
    'Promise 2',
    'Promise 3',
    'Timeout callback'
  ]);
});
