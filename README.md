# CounselFlow

CounselFlow is a production-structured legal lead management system for advocate firms. It combines a Next.js client portal and internal dashboard with an Express + MongoDB backend, JWT authentication, and Socket.io chat.

## Stack

- Frontend: Next.js App Router, React, Tailwind CSS, TypeScript
- Backend: Node.js, Express, MongoDB, Mongoose
- Auth: JWT + bcryptjs
- Realtime: Socket.io

## Workspace layout

- `frontend/`: public site, client portal, advocate workspace, admin workspace
- `backend/`: REST API, models, services, middleware, sockets

## Key capabilities

- Public landing page and case intake flow
- Client signup/login and case tracking
- Advocate dashboards, assigned cases, and availability toggle
- Admin dashboards, advocate management, and lead reassignment
- Category-based round-robin advocate assignment
- Realtime case chat with message persistence

## Environment setup

1. Copy `backend/.env.example` to `backend/.env`
2. Copy `frontend/.env.example` to `frontend/.env.local`
3. Ensure MongoDB is running locally or update `MONGO_URI`

## Run locally

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.
Backend runs on `http://localhost:5000`.

## Default admin

On first backend start, the API seeds an admin user from the backend environment values:

- Email: `ADMIN_EMAIL`
- Password: `ADMIN_PASSWORD`

## Validation completed

- `npm run build`
- `npm run lint`
- `node --check` across `backend/src/**/*.js`
