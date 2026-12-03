import { expect, type Page } from '@playwright/test';
import { USERS } from './data';

export async function loginAsStandardUser(page: Page) {
  await page.goto('/');
  await page.getByPlaceholder('Username').fill(USERS.standard.username);
  await page.getByPlaceholder('Password').fill(USERS.standard.password);
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/inventory\.html/);
}

/** Картка товару в каталозі за назвою (без звернення за індексом). */
export function inventoryItem(page: Page, name: string) {
  return page.getByTestId('inventory-item').filter({ hasText: name });
}
