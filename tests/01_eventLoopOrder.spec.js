// Demonstrates how microtasks (Promises) run before macrotasks (setTimeout)
const { test, expect } = require('@playwright/test');

test('Event loop ordering: Promise vs setTimeout', async () => {
  const logs = [];

  logs.push('Start');

  setTimeout(() => logs.push('Timeout callback'), 0);

  Promise.resolve().then(() => logs.push('Promise callback'));

  logs.push('End');

  // Give the event loop a chance to process microtasks and macrotasks
  await new Promise(res => setTimeout(res, 10));

  console.log(logs);

  // Expected: Start → End → Promise callback → Timeout callback
  expect(logs).toEqual([
    'Start',
    'End',
    'Promise callback',
    'Timeout callback'
  ]);
});
