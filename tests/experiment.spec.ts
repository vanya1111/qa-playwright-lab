import { test, expect, type Page } from '@playwright/test';
import { USERS } from './data';

// Експеримент кроку 6. УВАГА: явні паузи (waitForTimeout) тут використано
// навмисно, лише для порівняння з очікувальним твердженням.
// У робочих тестах курсу вони заборонені.
async function loginAsSlowUser(page: Page) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.slow.username);
  await page.getByPlaceholder('Password').fill(USERS.slow.password);
  await page.getByRole('button', { name: 'Login' }).click();
}

test.describe('Експеримент: пауза проти очікування', () => {
  test('пауза 1000 мс', async ({ page }) => {
    await loginAsSlowUser(page);
    await page.waitForTimeout(1000);
    expect(page.url()).toContain('inventory.html');
  });

  test('очікувальне твердження', async ({ page }) => {
    await loginAsSlowUser(page);
    await expect(page).toHaveURL(/inventory/);
  });

  test('пауза 5000 мс', async ({ page }) => {
    await loginAsSlowUser(page);
    await page.waitForTimeout(5000);
    expect(page.url()).toContain('inventory.html');
  });
});
