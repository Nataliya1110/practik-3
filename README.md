# Особистий сайт Наталії

Невеликий адаптивний сайт-візитка на **React + TypeScript + Vite**.

## Запуск у WebStorm

1. Відкрийте папку проєкту у WebStorm.
2. Переконайтеся, що встановлено Node.js (рекомендовано LTS).
3. Відкрийте Terminal у WebStorm та виконайте:

```bash
npm install
npm run dev
```

4. Перейдіть за локальною адресою, яку покаже Vite (зазвичай http://localhost:5173).

## Перевірка production-збірки

```bash
npm run build
npm run preview
```

## Структура

- `src/App.tsx` — компоненти та зміст сторінки.
- `src/styles.css` — стилі й адаптивна верстка.
- `src/main.tsx` — точка входу React.
- `index.html` — HTML-шаблон.
- `vite.config.ts` — конфігурація Vite.

Фото завантажуються з Unsplash, шрифти — з Google Fonts. Контактну адресу для кнопки «Написати мені» потрібно додати в `src/App.tsx` замість порожнього `mailto:`.
