import { test, expect } from './fixtures';
import { faker } from '@faker-js/faker';
import { makeCustomer } from './data/factories';

test.describe('Фабрика тестових даних', () => {
  test('однакове початкове значення дає однакового покупця', () => {
    faker.seed(2026);
    const first = makeCustomer();
    faker.seed(2026);
    const second = makeCustomer();

    expect(second).toEqual(first);
  });

  test('перевизначені поля мають пріоритет над згенерованими', () => {
    const customer = makeCustomer({ lastName: '', postalCode: 'ABCDE' });

    expect(customer.lastName).toBe('');
    expect(customer.postalCode).toBe('ABCDE');
    expect(customer.firstName).not.toBe('');
  });
});
