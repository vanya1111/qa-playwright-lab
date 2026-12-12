import { test, expect } from './fixtures';
import { InventoryPage } from './pages/inventory.page';
import { USERS } from './data/users';

test.describe('Вхід до системи', () => {
  // Збережений стан автентифікації тут шкодить: скидаємо його явно,
  // інакше тести проходили б без жодного входу
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('користувач із коректними даними потрапляє до каталогу', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAs(USERS.standard.username, USERS.standard.password);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(new InventoryPage(page).title).toHaveText('Products');
  });

  test('заблокований користувач отримує повідомлення про помилку', async ({
    page,
    loginPage,
  }) => {
    await loginPage.loginAs(USERS.locked.username, USERS.locked.password);

    await expect(loginPage.error).toBeVisible();
    await expect(loginPage.error).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('порожні поля не пропускають до системи', async ({ loginPage }) => {
    await loginPage.submitEmpty();

    await expect(loginPage.error).toContainText(/Username is required/i);
  });
});
