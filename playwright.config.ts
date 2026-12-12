import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    // BASE_URL дозволяє вказати локальний стенд, якщо доступ до мережі обмежено
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    // Swag Labs позначає елементи атрибутом data-test, а не data-testid
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    actionTimeout: 10_000,
  },
  projects: [
    // Підготовка: вхід виконується один раз, стан зберігається у файл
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
