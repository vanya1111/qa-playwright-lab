import { test, expect } from './fixtures';
import { USERS } from './data/users';

// Експеримент кроку 6 лабораторної № 6. УВАГА: явні паузи (waitForTimeout)
// тут використано навмисно, лише для порівняння з очікувальним твердженням.
// Тест входу не потребує збереженого стану.
test.describe('Експеримент: пауза проти очікування', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('пауза 1000 мс', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.slow.username, USERS.slow.password);
    await page.waitForTimeout(1000);
    expect(page.url()).toContain('inventory.html');
  });

  test('очікувальне твердження', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.slow.username, USERS.slow.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test('пауза 5000 мс', async ({ page, loginPage }) => {
    await loginPage.loginAs(USERS.slow.username, USERS.slow.password);
    await page.waitForTimeout(5000);
    expect(page.url()).toContain('inventory.html');
  });
});
