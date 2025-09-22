import { defineConfig, devices } from '@playwright/test';

/**
 * Smoke Test Configuration - Fast, essential tests only
 */
export default defineConfig({
  testDir: './tests',
  testMatch: '**/smoke.spec.ts',
  
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  
  /* Retry on CI only */
  retries: process.env.CI ? 1 : 0,
  
  /* Use fewer workers for smoke tests */
  workers: process.env.CI ? 1 : 2,
  
  /* Reporter to use */
  reporter: [
    ['html', { outputFolder: 'smoke-test-results' }],
    ['list']
  ],
  
  /* Shared settings for all the projects below */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'https://magiccardsio.herokuapp.com',

    /* Collect trace when retrying the failed test */
    trace: 'on-first-retry',
    
    /* Take screenshot on failure */
    screenshot: 'only-on-failure',
    
    /* Record video on failure */
    video: 'retain-on-failure',
    
    /* Timeout for each test */
    actionTimeout: 30000,
    navigationTimeout: 30000,
  },

  /* Configure projects for smoke tests - only essential browsers */
  projects: [
    {
      name: 'chromium-smoke',
      use: { ...devices['Desktop Chrome'] },
    },

    // Only add additional browsers if smoke tests pass on Chrome
    // {
    //   name: 'firefox-smoke',
    //   use: { ...devices['Desktop Firefox'] },
    // },
  ],

  /* Global timeout for the entire test suite */
  globalTimeout: 10 * 60 * 1000, // 10 minutes
  
  /* Timeout for each test */
  timeout: 2 * 60 * 1000, // 2 minutes per test
});
