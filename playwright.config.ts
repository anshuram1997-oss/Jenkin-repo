import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
 reporter: [
  ['list'],

  ['html', {
    outputFolder: 'playwright-report',
    open: 'never'
  }],

  ['allure-playwright', {
    resultsDir: 'allure-results'
  }]
],
  use: {
    screenshot: "only-on-failure",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
