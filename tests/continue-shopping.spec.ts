import { test, expect } from './fixtures';

const BACKPACK = 'Sauce Labs Backpack';
const BIKE_LIGHT = 'Sauce Labs Bike Light';
const BOLT_SHIRT = 'Sauce Labs Bolt T-Shirt';

// Лабораторна № 6, варіант 10: кнопка «Continue Shopping» повертає з кошика
// до каталогу зі збереженням доданих товарів.
test.describe('Continue Shopping', () => {
  test('кнопка повертає з кошика до каталогу', async ({
    page,
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product(BACKPACK).addToCart();
    await inventoryPage.header.openCart();
    await expect(page).toHaveURL(/cart\.html/);
    await expect(cartPage.title).toHaveText('Your Cart');

    await cartPage.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.cards).toHaveCount(6);
  });

  test('додані товари зберігаються після повернення до каталогу', async ({
    inventoryPage,
    cartPage,
  }) => {
    await inventoryPage.product(BACKPACK).addToCart();
    await inventoryPage.product(BIKE_LIGHT).addToCart();
    await inventoryPage.header.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK, BIKE_LIGHT]);

    await cartPage.continueShopping();

    // лічильник і стан кнопок у каталозі збережено
    await expect(inventoryPage.header.cartBadge).toHaveText('2');
    await expect(inventoryPage.product(BACKPACK).removeButton).toBeVisible();
    await expect(inventoryPage.product(BIKE_LIGHT).removeButton).toBeVisible();
    await expect(inventoryPage.product(BOLT_SHIRT).addButton).toBeVisible();

    // склад кошика не змінився
    await inventoryPage.header.openCart();
    await expect(cartPage.itemNames).toHaveText([BACKPACK, BIKE_LIGHT]);
  });
});
