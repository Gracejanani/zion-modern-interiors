# ZION Modern Interiors

**Tagline:** Modern Living, Timeless Style  
**Brand colour:** Navy `#08265c`

A responsive React + Vite website with a Supabase-backed API, email/password administrator access, project portfolio, product catalogue and enquiry management.

## Pages
- `/` — Home, services, process, featured work, why ZION, testimonials placeholders, FAQ and contact enquiry form.
- `/services` — Residential, commercial, modular kitchen, wardrobe, space planning and 3D design services.
- `/portfolio` — Category filters, project cards and image lightbox.
- `/portfolio/:slug` — Project details, optional before/after imagery and video.
- `/products` and `/products/:slug` — Product catalogue and details.
- `/privacy` — Privacy information.
- `/admin` — Supabase Auth email/password login, portfolio/product CRUD, media upload and enquiry management.
- Unknown routes show a custom 404 page.

## Stack
- Frontend: React 18, Vite, React Router, Lucide icons.
- Authentication and database: Supabase Auth + PostgreSQL.
- Media: Supabase Storage bucket `zion-media`.
- API: Vercel serverless functions under `/api`; local development can use the Express API in `server/`.
- Analytics: Vercel Analytics.

## Supabase setup
1. Open the Supabase SQL Editor and run all of `supabase/schema.sql`.
2. In Supabase Authentication, create the administrator user with the intended email and password.
3. Copy that user's UUID from Authentication > Users.
4. Add only that UUID to the allowlist:
   ```sql
   insert into public.admin_users (user_id)
   values ('PASTE_AUTH_USER_UUID')
   on conflict (user_id) do nothing;
   ```
5. The SQL creates the public `zion-media` bucket and admin-only upload/update/delete policies. Public visitors can view uploaded media.
6. Never expose `SUPABASE_SECRET_KEY` in frontend variables or source control.

## Environment variables

### Frontend build (Vercel project)
```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
VITE_API_URL=/api
```

### Vercel serverless API
```env
SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
SUPABASE_PUBLISHABLE_KEY=sb_publishable_REPLACE_ME
SUPABASE_SECRET_KEY=YOUR_SERVER_ONLY_SECRET_KEY
```

### Local Express API
Set the same three server variables in `server/.env`, then run:
```bash
cd server
npm install
npm run dev
```
In another terminal:
```bash
cd client
npm install
npm run dev
```
Open `http://localhost:5173`. The Vite development server proxies `/api` to the local Express server on port 5000.

## Deployment
The root `vercel.json` builds the React client and serves API functions from `api/`. Add the frontend and server environment variables above to the Vercel project, then redeploy. The API verifies the Supabase Auth access token and checks membership in `public.admin_users` for every protected admin operation.

## Business content still required
Replace the `TODO_*` values in `client/src/App.jsx` with verified information:
- `TODO_PHONE`, `TODO_WHATSAPP`, `TODO_EMAIL`
- `TODO_BUSINESS_ADDRESS`, `TODO_BUSINESS_HOURS`, `TODO_GOOGLE_MAPS_EMBED_URL`
- `TODO_INSTAGRAM_URL`, `TODO_FACEBOOK_URL`

Also supply ZION-owned/licensed project photographs, real before/after pairs, genuine customer testimonials, service area and the correct contact details. Current Unsplash images are illustrative design references and must not be presented as completed ZION projects. Testimonials are visibly marked placeholders.

## Quality checks
Run `npm run build --prefix client`. The repository currently uses Vite; no TypeScript type-check script exists. Run the configured lint script only after one is added. Lighthouse and WCAG checks must be run against a deployed preview with the real media/content and final business details; do not treat target scores as measured results.
