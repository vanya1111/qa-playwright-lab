# qa-playwright-lab — автоматизація вебінтерфейсу (лабораторні № 6–8)

Тести Playwright для навчального магазину Swag Labs
(https://www.saucedemo.com). Після рефакторингу (лабораторна № 8) тести
організовано за патерном Page Object Model.

## Запуск

```bash
npm install
npx playwright install chromium
npm test                  # усі тести, крім експерименту
npm run test:stability    # --workers=4 --repeat-each=5
npm run test:experiment   # експеримент лабораторної № 6 (навмисна помилка)
npm run report            # HTML-звіт
```

## Структура

```
playwright.config.ts          # проєкти setup і chromium, збережений стан
tests/
├── pages/                    # сторінкові об’єкти (без тверджень)
│   ├── login.page.ts
│   ├── inventory.page.ts
│   ├── cart.page.ts
│   └── checkout.page.ts
├── components/               # компоненти, побудовані від кореневого локатора
│   ├── header.component.ts
│   └── product-card.component.ts
├── fixtures/index.ts         # фікстури: сторінкові об’єкти, seedFaker
├── data/                     # users.ts, factories.ts (Faker)
├── auth.setup.ts             # вхід один раз → .auth/standard.json
└── *.spec.ts                 # тести без локаторів
```

Файл `.auth/standard.json` містить сесійні дані й не потрапляє до репозиторію.

## Варіант 10 (лабораторна № 8)

Параметризація сортування каталогу за чотирма варіантами (`az`, `za`, `lohi`,
`hilo`) через один метод сторінкового об’єкта `InventoryPage.sortBy(option)`
(`tests/sorting.spec.ts`).
