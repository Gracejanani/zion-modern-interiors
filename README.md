# ZION Modern Interiors

Multi-page interior design and product catalogue for ZION, built with React + Vite, Node.js + Express and MongoDB.

## Features
- Gradient navy / royal-blue / cyan brand theme and enlarged ZION logo.
- Home, product catalogue, product details and admin pages.
- AIS-style uPVC and aluminium doors/windows, glass solutions, shower enclosures and facade families, plus ZION modular kitchens, wardrobes, TV units, pooja-room and bathroom-door services.
- MongoDB product and enquiry storage.
- Admin product create, edit and delete; protected enquiry listing.

## Run locally
Requirements: Node.js 18+ and MongoDB.
1. Backend: `cd server`, copy `.env.example` to `.env`, set `MONGODB_URI`, a long private `ADMIN_API_KEY`, and `CLIENT_ORIGIN=http://localhost:5173`; run `npm install` and `npm run dev`.
2. Frontend: `cd client`, run `npm install` and `npm run dev`.
3. Open `http://localhost:5173`; admin page is `http://localhost:5173/admin`.

The first catalogue request seeds the initial catalogue into MongoDB if the products collection is empty.

## Production deployment
Deploy the React client and Express API as separate services. Set frontend variable `VITE_API_URL` to the deployed API base URL (for example `https://your-api.example.com/api`). Set API `CLIENT_ORIGIN` to the deployed frontend URL, and configure `MONGODB_URI` and `ADMIN_API_KEY` only in backend environment settings. Do not put the admin key in frontend build variables.

The admin panel asks for the backend `ADMIN_API_KEY`; it is kept in the current browser session and sent in a request header. Use HTTPS and a strong unique secret. For larger production use, replace the shared admin key with individual authenticated admin accounts and role-based access.

## API
- `GET /api/health`
- `GET /api/projects` (optional `?category=...`)
- `POST /api/projects` (admin key required)
- `PUT /api/projects/:id` (admin key required)
- `DELETE /api/projects/:id` (admin key required)
- `POST /api/enquiries`
- `GET /api/enquiries` (admin key required)

## Product content and imagery
Product family names and category structure are based on publicly listed AIS Windows product families. Descriptions are independently paraphrased summaries, not copied page text. Product images currently use illustrative stock-image URLs; replace them with ZION-owned, licensed, or supplier-authorised product photos before publishing. AIS is a separate brand and this website is not an AIS-owned or AIS-endorsed website.
