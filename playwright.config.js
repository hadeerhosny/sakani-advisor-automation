// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  // Pre-prod is slow and sometimes the login hangs, so retry a failed test once
  retries: 1,
  workers: 1,
  reporter: 'html',

  // Pre-prod is slow, so we give each test enough time (4 minutes)
  timeout: 240000,
  expect: { timeout: 15000 },

  use: {
    baseURL: 'https://pre-sakani.housingapps.sa',
    screenshot: 'on',
    video: 'on',
    trace: 'on',
    actionTimeout: 20000,
    navigationTimeout: 60000,
  },

  projects: [
    {
      name: 'chromium',
      // Use the Google Chrome installed on the laptop
      // instead of the Chromium downloaded by Playwright (it crashes on launch)
      use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    },
  ],
});
