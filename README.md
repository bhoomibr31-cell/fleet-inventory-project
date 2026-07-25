# Fleet Inventory Management System

A full-stack inventory & analytics dashboard for automotive parts/fleet stock, built with **Angular, Node.js/Express, and MongoDB**. Includes JWT authentication, role-based access control, and Plotly.js-powered analytics.

## Features
- JWT authentication with role-based access (Admin / Viewer)
- Full CRUD for inventory items (SKU, category, quantity, supplier, location)
- Stock-in / stock-out transaction logging with automatic quantity updates
- Search, filter, and pagination on the inventory list
- Dashboard with KPI summary (total items, stock value, low-stock alerts) and Plotly.js charts (category breakdown, 30-day stock trend)

## Tech Stack
- **Frontend:** Angular, TypeScript, Reactive Forms, Plotly.js
- **Backend:** Node.js, Express, JWT, bcrypt
- **Database:** MongoDB (Mongoose)

## Project Structure
```
fleet-inventory-project/
├── server/          # Express API
│   ├── config/       # DB connection
│   ├── models/       # Mongoose schemas: User, InventoryItem, Transaction
│   ├── middleware/   # auth (JWT verify) + role (RBAC)
│   ├── controllers/  # Business logic
│   ├── routes/       # API endpoints
│   └── server.js
└── client/           # Angular source files (drop into a fresh `ng new` project)
    └── src/app/
        ├── models/
        ├── services/
        ├── guards/
        └── interceptors/
```

## Getting Started

### 1. Backend
```bash
cd server
npm install
cp .env.example .env   # then fill in your MongoDB Atlas URI and a JWT secret
npm run dev
```
API runs on `http://localhost:5000`.

### 2. Frontend
The `client/` folder here only contains the hand-written source files (services, guards, models, interceptor) — not a full Angular CLI scaffold, since that needs to be generated locally.

```bash
npm install -g @angular/cli
ng new fleet-inventory-client --routing --style=scss
cd fleet-inventory-client
npm install plotly.js-dist-min
```
Then copy the files from `client/src/app/` in this repo into the matching folders in your new Angular project, and generate the components you need:
```bash
ng generate component components/login
ng generate component components/inventory-list
ng generate component components/inventory-form
ng generate component components/dashboard
```
Wire up `app.config.ts` to register `authInterceptor` via `provideHttpClient(withInterceptors([authInterceptor]))`, and add routes using `authGuard` / `roleGuard`.

## API Reference

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register new user |
| POST | `/api/auth/login` | Public | Login, returns JWT |
| GET | `/api/auth/me` | Authenticated | Get current user |
| GET | `/api/inventory` | Authenticated | List items (search, category, page, limit) |
| GET | `/api/inventory/:id` | Authenticated | Get single item |
| POST | `/api/inventory` | Admin | Create item |
| PUT | `/api/inventory/:id` | Admin | Update item |
| DELETE | `/api/inventory/:id` | Admin | Delete item |
| GET | `/api/transactions` | Authenticated | List recent transactions |
| GET | `/api/transactions/item/:itemId` | Authenticated | Transaction history for one item |
| POST | `/api/transactions` | Admin | Log stock-in/stock-out (auto-updates quantity) |
| GET | `/api/dashboard/summary` | Authenticated | KPI totals + category breakdown |
| GET | `/api/dashboard/trends` | Authenticated | 30-day stock movement (for Plotly charts) |

## Roadmap / Next Steps
- [ ] Build the Angular components (login, inventory list/form, dashboard with Plotly charts)
- [ ] Deploy backend to Render/Railway, frontend to Vercel/Netlify, DB on MongoDB Atlas
- [ ] Add unit tests (Jest for backend, Jasmine/Karma for Angular)
- [ ] Add a seed script for demo data

## Author
Bhoomi B R
