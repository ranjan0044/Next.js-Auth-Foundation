# NextForge Auth Foundation (v1)

A production-ready **Next.js authentication and security foundation** designed to be reused across multiple SaaS and ERP projects.

This repository provides a **clean, scalable starting point** with authentication, middleware-based security, tenant context, and database setup already solved.

---

## 🚀 What This Foundation Includes

### ✅ Core Features
- Next.js App Router
- TypeScript-first setup
- Prisma + PostgreSQL
- JWT-based authentication
- HTTP-only session cookies
- Global middleware security
- Multi-tenant ready (user + organization/shop)
- Standardized API error handling
- Clean project structure

---

## 🧱 Architecture Overview
app/ → Routing & API endpoints
├─ api/
│ ├─ auth/ → signup, login, logout
│ ├─ me/ → current user & tenant
│ └─ health/ → health check
├─ page.tsx
└─ layout.tsx

src/ → Business logic (framework-agnostic)
├─ auth/ → session & auth helpers
├─ lib/ → shared utilities & error handling
├─ domain/ → domain logic (future use)
└─ modules/ → feature modules (future use)

prisma/ → Database schema & migrations
middleware.ts → Global API security middleware

---

## 🔐 Authentication Flow

1. **Signup**
   - Creates tenant (shop / organization)
   - Creates owner user
   - Issues session cookie

2. **Login**
   - Verifies credentials
   - Issues JWT session cookie

3. **Middleware**
   - Runs before every `/api/*` request
   - Validates session
   - Injects `x-user-id` and `x-shop-id` headers

4. **Protected APIs**
   - Automatically secured
   - No auth logic inside routes


---


## 🧪 Available APIs

### Public
- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET  /api/health`

### Protected
- `GET  /api/me`
- `POST /api/auth/logout`

---

## 🗄️ Database Setup

### Requirements
- PostgreSQL installed
- Empty database created

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/db_name
JWT_SECRET=your-secret-key

Run Migrations
npm install
npx prisma migrate dev

🛡️ Security Notes

Passwords are hashed

Cookies are HTTP-only

JWT verification is Edge-runtime safe

No secrets are committed to Git



🔁 Reusing This Foundation


### To start a new project:

git clone <this-repo> new-project
cd new-project
npm install

Update .env, run migrations, and start building features.