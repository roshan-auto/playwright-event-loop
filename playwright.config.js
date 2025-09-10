// Minimal Playwright config for event loop labs
const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: 'tests',
  timeout: 30_000,
  reporter: [['list']], // Simple console reporter
  use: {
    trace: 'on-first-retry'
  }
});
