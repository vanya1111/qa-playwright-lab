import { test, expect } from './fixtures';
import type { SortOption } from './pages/inventory.page';

// Лабораторна № 8, варіант 10: параметризація сортування за чотирма
// варіантами через один метод сторінкового об’єкта – sortBy(option).
// Очікуваний порядок обчислюється з вихідних даних самого каталогу,
// а не записується вручну.
const BY_NAME: { option: SortOption; title: string; descending: boolean }[] = [
  { option: 'az', title: 'за назвою від A до Z', descending: false },
  { option: 'za', title: 'за назвою від Z до A', descending: true },
];

const BY_PRICE: { option: SortOption; title: string; descending: boolean }[] = [
  { option: 'lohi', title: 'за ціною від меншої до більшої', descending: false },
  { option: 'hilo', title: 'за ціною від більшої до меншої', descending: true },
];

test.describe('Сортування каталогу', () => {
  for (const { option, title, descending } of BY_NAME) {
    test(`сортування ${title}`, async ({ inventoryPage }) => {
      const ascending = (await inventoryPage.names()).sort();
      const expected = descending ? [...ascending].reverse() : ascending;

      await inventoryPage.sortBy(option);

      // poll повторює зчитування, доки порядок не оновиться
      await expect.poll(() => inventoryPage.names()).toEqual(expected);
      await expect(inventoryPage.cards).toHaveCount(6);
    });
  }

  for (const { option, title, descending } of BY_PRICE) {
    test(`сортування ${title}`, async ({ inventoryPage }) => {
      const ascending = (await inventoryPage.prices()).sort((a, b) => a - b);
      const expected = descending ? [...ascending].reverse() : ascending;

      await inventoryPage.sortBy(option);

      await expect.poll(() => inventoryPage.prices()).toEqual(expected);
      await expect(inventoryPage.cards).toHaveCount(6);
    });
  }
});
