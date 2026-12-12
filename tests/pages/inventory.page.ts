import { type Page, type Locator } from '@playwright/test';
import { ProductCard } from '../components/product-card.component';
import { Header } from '../components/header.component';

export type SortOption = 'az' | 'za' | 'lohi' | 'hilo';

export class InventoryPage {
  readonly header: Header;
  readonly title: Locator;
  readonly cards: Locator;
  private readonly sort: Locator;

  constructor(private readonly page: Page) {
    this.header = new Header(page.locator('.primary_header'));
    this.title = page.getByTestId('title');
    this.cards = page.getByTestId('inventory-item');
    this.sort = page.locator('[data-test="product-sort-container"]');
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  product(name: string): ProductCard {
    return new ProductCard(this.cards.filter({ hasText: name }));
  }

  /** Єдиний метод сортування для всіх чотирьох варіантів. */
  async sortBy(option: SortOption): Promise<void> {
    await this.sort.selectOption(option);
  }

  async names(): Promise<string[]> {
    return this.cards.locator('.inventory_item_name').allTextContents();
  }

  async prices(): Promise<number[]> {
    const texts = await this.cards
      .locator('.inventory_item_price')
      .allTextContents();
    return texts.map((t) => Number(t.replace('$', '')));
  }
}
