# qa-playwright-lab — автоматизація вебінтерфейсу (лабораторна № 6)

Тести Playwright для навчального магазину Swag Labs
(https://www.saucedemo.com).

## Запуск

```bash
npm install
npx playwright install chromium firefox
npm test                                  # усі тести, крім експерименту, у двох браузерах
npm run test:chromium                     # те саме лише в Chromium
npm run test:experiment                   # експеримент кроку 6 (там є навмисна помилка)
npx playwright show-report                # HTML-звіт
```

Якщо доступ до сайту обмежено, адресу локального стенду можна передати змінною
`BASE_URL`.

## Структура

```
playwright.config.ts            # два браузери, trace, screenshot, testIdAttribute
tests/data.ts                   # облікові дані стенду
tests/login.spec.ts             # сценарії входу
tests/inventory.spec.ts         # каталог: кількість, сортування, кошик
tests/experiment.spec.ts        # крок 6: пауза проти очікування
tests/helpers.ts                # вхід і пошук картки товару
tests/continue-shopping.spec.ts # варіант 10: Continue Shopping
```

## Варіант 10

Кнопка «Continue Shopping» у кошику повертає до каталогу зі збереженням
доданих товарів. Два тести:

1. кнопка повертає з кошика до каталогу (адреса, заголовок, 6 товарів);
2. додані товари зберігаються: лічильник, стан кнопок «Remove» / «Add to cart»
   та склад кошика після повторного відкриття.
