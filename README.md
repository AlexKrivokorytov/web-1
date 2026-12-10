# Laboratory Work No. 12

A React application with React Router 7 and two contact forms.

## Run

```bash
npm install
npm run dev
```

## Build and preview

```bash
npm run build
npm run preview
```

## Main files

- `src/App.jsx` defines the routes.
- `src/layouts/RootLayout.jsx` renders the shared layout and its child route through `Outlet`.
- `src/pages/NotFound.jsx` shows the unknown path and links to Home.
- `src/hooks/useNavigateCountdown.js` returns to Home five seconds after a successful submission.
- `src/context/ThemeContext.jsx` stores and switches the light/dark theme.
- `src/hooks/useFetchEmployees.js` loads employees and exposes loading/error states.
- `src/data/news.js` contains mock news data.
- `src/components/` contains reusable React components.
- `src/pages/Home.jsx` stores the compact view state and renders the home page.
- `src/pages/About.jsx` loads and filters employees.
- `src/pages/Contacts.jsx` renders the contact form.
- `src/sections/ContactFormBasic.jsx` sends `FormData`.
- `src/sections/ContactFormRHF.jsx` validates fields and sends JSON with React Hook Form.

## Демонстрація лабораторної №12

1. Відкрийте Home, About і Contacts через меню. Покажіть зміну URL, активне посилання та кнопки браузера «Назад» і «Вперед».
2. Оновіть сторінку `/contacts`. Відкрийте `/missing` та покажіть 404, адресу й посилання Back to Home.
3. Надішліть кожну форму з тестовими даними. Покажіть відлік від п’яти секунд, перехід на `/` та повідомлення «Message sent.» на головній.
4. Повторіть перевірку в `npm run preview`. Після деплою на Vercel перевірте прямі адреси та POST `/echo/post`.

Контрольні питання №12

1. Режими React Router 7: Declarative, Data та Framework. Окремо є стратегії рендерингу CSR, SSR та SSG.
2. `useSearchParams` читає та оновлює параметри рядка запиту в URL.
3. `Link` виконує перехід. `NavLink` також визначає активний стан посилання.
4. `useNavigate` виконує програмний перехід, наприклад після успішного надсилання форми.
5. `Outlet` відображає дочірній маршрут усередині батьківського компонента.

## Перевірка форм лабораторної №11

1. Запустіть `npm run dev`, відкрийте Contacts, потім DevTools → Network та Console.
2. У режимі FormData введіть тестові ім’я, email (`demo@example.com`) і повідомлення. Натисніть Send. Покажіть POST `/echo/post`, поля Form Data і відповідь сервера.
3. Перейдіть до React Hook Form і натисніть Send з порожніми полями. Покажіть помилки під полями. Заповніть форму й повторіть відправлення, щоб показати JSON у Payload.
4. Після успішного запиту форма очищається і показує «Message sent.». Перевірте обидва режими також після `npm run build` і `npm run preview`.

Vite проксіює `/echo/post` до Postman Echo у dev та preview. Для Vercel той самий маршрут описано у `vercel.json`. Використовуйте вигадані дані, оскільки форми надсилають їх до зовнішнього сервісу.

Для звіту додайте посилання на репозиторій і розгорнутий сайт, скриншоти команд dev/build/preview та папки `dist`. Для особистого захисту також додайте скриншоти локального й розгорнутого сайту. Якщо роботу здаєте без захисту, додайте коментарі до кожного кроку та відповіді нижче.

## Контрольні питання

1. У контрольованого поля значення задає React через `value` і `onChange`. Неконтрольоване поле зберігає значення в DOM. У цій роботі RHF використовує неконтрольовані поля.
2. `register` підключає поле до RHF за іменем і додає правила валідації. Повернений `ref` пов’язує бібліотеку з DOM-елементом.
3. `handleSubmit` перевіряє поля й викликає `onValid` з даними або `onInvalid` з помилками.
4. `watch` відстежує поточні значення полів.
5. `formState` містить, зокрема, `errors`, `isSubmitting` і `isDirty`. Можна дістати лише потрібні властивості через деструктуризацію.
