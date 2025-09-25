import { defineConfig, devices } from '@playwright/test';
import { ConfigReader } from './utils/config-reader';

const configReader = new ConfigReader();

export default defineConfig({
  testDir: './features',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html'],
    ['json', { outputFile: 'test-results.json' }],
    ['allure-playwright']
  ],
  use: {
    baseURL: configReader.getBaseUrl(),
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    viewport: configReader.getViewport(),
    launchOptions: {
      slowMo: configReader.getSlowMo(),
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});