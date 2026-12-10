import { defineConfig,devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [
  ['list'],
  ['html', { open: 'never' }],
  ['allure-playwright'],
]
,
  use: {
    baseURL: 'https://www.saucedemo.com',
     testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
  { name: 'setup', testMatch: /auth\.setup\.ts/ },
  {
    name: 'chromium',
    use: {
      ...devices['Desktop Chrome'],
      storageState: '.auth/standard.json',
    },
    dependencies: ['setup'],
  },
],

});
