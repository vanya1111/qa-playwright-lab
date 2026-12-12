import { type Locator } from '@playwright/test';

/** Картка товару в каталозі. Усі локатори будуються від кореня картки. */
export class ProductCard {
  readonly name: Locator;
  readonly price: Locator;
  // Кнопки відкрито для тверджень про стан картки (видно «Remove» чи «Add to cart»)
  readonly addButton: Locator;
  readonly removeButton: Locator;

  constructor(readonly root: Locator) {
    this.name = root.locator('.inventory_item_name');
    this.price = root.locator('.inventory_item_price');
    this.addButton = root.getByRole('button', { name: 'Add to cart' });
    this.removeButton = root.getByRole('button', { name: 'Remove' });
  }

  async addToCart(): Promise<void> {
    await this.addButton.click();
  }

  async remove(): Promise<void> {
    await this.removeButton.click();
  }
}
