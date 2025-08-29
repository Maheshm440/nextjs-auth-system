# Next.js Authentication System

A clean, assignment-style **Next.js** project using **API routes**, **MongoDB**, **bcryptjs**, and **cookie-based JWT sessions**. It supports:

- Register (sign up) with email & password
- Login with registered credentials
- Stay logged in via httpOnly cookie session
- Logout (clears session cookie)
- Basic validation (duplicate email, password length)

---

## 📦 Tech
- **Next.js (Pages Router)** – API routes in `pages/api/*`
- **MongoDB (Node driver)** – simple and fast
- **bcryptjs** – pure JS password hashing (no native build)
- **jsonwebtoken** + **cookie** – JWT in an httpOnly cookie

---

## 🧪 Quick Start

1. **Install deps**
   ```bash
   npm install
   # or
   yarn
   ```

2. **Create `.env.local`** (in project root)
   ```ini
   MONGODB_URI=mongodb://127.0.0.1:27017/nextjs_auth_demo
   JWT_SECRET=super-secret-jwt-key-change-me
   COOKIE_NAME=nextjs_auth_token
   NODE_ENV=development
   ```

3. **Run dev server**
   ```bash
   npm run dev
   # open http://localhost:3000
   ```

> Optional: use a free MongoDB Atlas cluster and paste its connection string into `MONGODB_URI`.

---

## 🧰 Scripts
- `npm run dev` – start dev server
- `npm run build` – build for production
- `npm start` – start production build

---

## 🔐 Notes
- Passwords are stored **hashed** with bcryptjs (10 rounds).
- JWT is sent as an **httpOnly** cookie (SameSite=Lax, Secure in production).
- Basic validation prevents duplicate emails and enforces a minimum password length.

---

## 🚀 Push to GitHub

```bash
git init
git add .
git commit -m "feat: nextjs auth system (register/login/logout with JWT cookies)"
gh repo create nextjs-auth-system --public --source=. --remote=origin --push
# or, if you prefer manual:
# git remote add origin https://github.com/<your-username>/nextjs-auth-system.git
# git push -u origin main
```

---

## 🧭 Endpoints
- `POST /api/auth/register` – create account
- `POST /api/auth/login` – login and set cookie
- `POST /api/auth/logout` – clear cookie
- `GET  /api/auth/me` – get current user from cookie

---
