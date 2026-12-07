# ШПАЛЬТА — Міні-блог (Next.js + Express)

Повноцінний full-stack міні-блог із JWT-авторизацією через `httpOnly` cookies, ролями (`USER` / `ADMIN`), публічною стрічкою постів із пошуком та пагінацією, детальною сторінкою статті й адмін-панеллю.

## Стек

- **Frontend:** Next.js (App Router, TypeScript), Tailwind CSS, TanStack Query v5, Axios, Zustand, Formik + Yup, `use-debounce`, `react-hot-toast`.
- **Backend:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, JWT (`jsonwebtoken`), `bcryptjs`, `yup`.

## Швидкий запуск

### 1. Backend
```bash
cd backend
npm install
# Заповніть backend/.env (див. backend/.env.example)
npx prisma db push
npm run prisma:seed
npm run dev
```
Сервер запуститься на `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
# Заповніть frontend/.env.local (див. frontend/.env.example)
npm run dev
```
Фронтенд запуститься на `http://localhost:3000`.

## Тестові доступи (після `npm run prisma:seed`)

- **Адміністратор:** `admin@miniblog.dev` / `Admin123!`
- **Користувач:** `user@miniblog.dev` / `User123!`

## Основні ендпоінти Backend (`/api`)

- `GET /health` — перевірка стану сервера
- `POST /auth/register` — реєстрація користувача (`USER`)
- `POST /auth/login` — вхід (повертає `user` та JWT `token`)
- `GET /auth/me` — поточний користувач (`Bearer` token)
- `GET /posts` — публічний список постів (`?search=&page=1&limit=6`)
- `GET /posts/:id` — детальна інформація про пост
- `GET /posts/admin/all` — усі пости для адміна (`ADMIN`)
- `POST /posts`, `PATCH /posts/:id`, `DELETE /posts/:id` — керування постами (`ADMIN`)
