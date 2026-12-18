# ZION Modern Interiors — Supabase setup

## 1. Create the database tables
Open your Supabase project → SQL Editor → New query. Copy and run the complete contents of `supabase/schema.sql`.

This creates:
- `public.products`: product catalogue and admin-managed product details.
- `public.enquiries`: customer enquiry submissions and UTM tracking.
- Row Level Security is enabled. The current application accesses these tables through the server only.

## 2. Vercel environment variables
Set these for Production (and Preview if required):

| Key | Value |
| --- | --- |
| `SUPABASE_URL` | Supabase Project URL |
| `SUPABASE_SECRET_KEY` | Supabase secret key (`sb_secret_...`) |
| `ADMIN_API_KEY` | A long, random admin-only password you create |
| `CLIENT_ORIGIN` | `https://zion-modern-interiors.vercel.app` |

The React client uses `/api` and does not need a Supabase secret key. Never add `SUPABASE_SECRET_KEY` to a `VITE_...` variable or commit it to GitHub.

The existing `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` variables are optional for this server-mediated architecture.

## 3. Admin panel
Open `/admin` and sign in using the exact value saved in Vercel as `ADMIN_API_KEY`.

## 4. Verify
After the SQL has run and Vercel has redeployed, open:
`https://zion-modern-interiors.vercel.app/api/health`

Expected response:
`{"status":"ok","service":"Zion Modern Interiors API","database":"connected"}`

If the response says `not_configured`, check Vercel environment variable names and redeploy.
If it says `unavailable`, check that the SQL schema was run in the same Supabase project referenced by `SUPABASE_URL`.
