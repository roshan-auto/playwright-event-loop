# Playwright Event Loop Labs ⏳

This repo demonstrates **how JavaScript's event loop works** — specifically why
**Promises (microtasks)** run before **setTimeout (macrotasks)** — using simple Playwright tests.

## 🌟 What You'll Learn
- Why `Promise.then` callbacks always fire before `setTimeout`
- How the event loop clears the **microtask queue** before moving to a macrotask
- Why even `setTimeout(..., 0)` doesn’t run immediately

## 📂 Project Layout
```
tests/
  01_eventLoopOrder.spec.js   # Single promise vs timeout
  02_multipleMicrotasks.spec.js # Multiple promises drained before timeout
```

## ⚡ Quick Start
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run tests:
   ```bash
   npm test
   ```

3. Watch the console output:
   ```
   [ 'Start', 'End', 'Promise callback', 'Timeout callback' ]
   ```

   And for multiple microtasks:
   ```
   [ 'Promise 1', 'Promise 2', 'Promise 3', 'Timeout callback' ]
   ```

## 🔬 Labs

### Lab 1: Promise vs Timeout
- Open `tests/01_eventLoopOrder.spec.js`
- Run `npm test`
- See how the promise callback fires before the timeout, even with `0ms`.

### Lab 2: Multiple Promises
- Open `tests/02_multipleMicrotasks.spec.js`
- Run `npm test`
- Notice how *all* promise callbacks run before the timeout.

## 🧩 Next Steps
- Add failing tests that rely on `setTimeout(0)` to simulate flaky waits
- Extend to Playwright UI examples with waits and retries
- Link this repo with Async/Await labs in the article series
