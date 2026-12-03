import { test, expect } from '@playwright/test';
import { loginAsStandardUser, inventoryItem } from './helpers';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';
const BOLT_SHIRT = 'Sauce Labs Bolt T-Shirt';

// Варіант 10: кнопка «Continue Shopping» повертає з кошика до каталогу
// зі збереженням доданих товарів.
test.describe('Continue Shopping', () => {
  test.beforeEach(async ({ page }) => {
    await loginAsStandardUser(page);
  });

  test('кнопка повертає з кошика до каталогу', async ({ page }) => {
    await inventoryItem(page, BACKPACK)
      .getByRole('button', { name: 'Add to cart' })
      .click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(page.getByTestId('title')).toHaveText('Your Cart');

    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('додані товари зберігаються після повернення до каталогу', async ({
    page,
  }) => {
    await inventoryItem(page, BACKPACK)
      .getByRole('button', { name: 'Add to cart' })
      .click();
    await inventoryItem(page, BIKE_LIGHT)
      .getByRole('button', { name: 'Add to cart' })
      .click();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText([
      BACKPACK,
      BIKE_LIGHT,
    ]);

    await page.getByRole('button', { name: 'Continue Shopping' }).click();

    // лічильник і стан кнопок у каталозі збережено
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
    await expect(
      inventoryItem(page, BACKPACK).getByRole('button', { name: 'Remove' }),
    ).toBeVisible();
    await expect(
      inventoryItem(page, BIKE_LIGHT).getByRole('button', { name: 'Remove' }),
    ).toBeVisible();
    await expect(
      inventoryItem(page, BOLT_SHIRT).getByRole('button', {
        name: 'Add to cart',
      }),
    ).toBeVisible();

    // склад кошика не змінився
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('inventory-item-name')).toHaveText([
      BACKPACK,
      BIKE_LIGHT,
    ]);
  });
});
