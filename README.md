# Лабораторна робота №13

React-застосунок із глобальним станом Redux Toolkit. Redux керує перемиканням теми та завантаженням і фільтрацією списку працівників на сторінці About.

## Запуск

```bash
npm install
npm run dev
```

## Збірка

```bash
npm run build
npm run preview
```

## Основні файли

- `src/app/store.js` — Redux store і Redux DevTools для режиму розробки.
- `src/features/theme/themeSlice.js` — стан і перемикання теми.
- `src/features/employees/employeesThunks.js` — асинхронне завантаження працівників.
- `src/features/employees/employeesSlice.js` — дані та стани запиту працівників.
- `src/pages/About.jsx` — показ і пошук працівників.
- `Звіт лабораторна робота 13.md` — звіт і відповіді на контрольні запитання.
