# Zion Modern Interiors

A responsive home-interiors website starter built with React, Vite, Node.js, Express and MongoDB. Brand palette: deep navy, royal blue, cyan and white.

## Run locally
1. Install Node.js 18+ and have a MongoDB database available (local or Atlas).
2. Backend: `cd server && cp .env.example .env && npm install && npm run dev`
3. Frontend: `cd client && npm install && npm run dev`
4. Open http://localhost:5173.

Set `MONGODB_URI` and a private `ADMIN_API_KEY` in server/.env. Never commit .env.

## API
- GET /api/health
- GET /api/projects
- POST /api/enquiries
- GET /api/enquiries (requires x-admin-key)

Replace demo images and contact details with Zion-owned/licensed content before production. This is a starter implementation; configure hosting, MongoDB Atlas, HTTPS, backups, CAPTCHA and email notifications before launch.
