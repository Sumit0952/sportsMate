# Backend API

Simple Express + Mongoose API for `Item` resource.

Setup

1. Copy `.env.example` to `.env` and set `MONGO_URI` with your MongoDB connection string.
2. Install dependencies: `npm install` (run inside Backend folder).
3. Start server: `npm start` or `npm run dev` (requires `nodemon`).

API endpoints (base /api/items)

- GET /api/items
- GET /api/items/:id
- POST /api/items  { title, description?, done? }
- PUT /api/items/:id { title, description?, done? }
- PATCH /api/items/:id { any subset of fields }
- DELETE /api/items/:id

The server listens on PORT from `.env` or 4000.
