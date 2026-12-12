import { faker } from '@faker-js/faker';

export interface Customer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

/**
 * Дані покупця. Усі поля генеруються, а тест перевизначає лише ті, що
 * важливі для сценарію: з тіла тесту одразу видно, що саме він перевіряє.
 */
export function makeCustomer(overrides: Partial<Customer> = {}): Customer {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode('#####'),
    ...overrides,
  };
}
