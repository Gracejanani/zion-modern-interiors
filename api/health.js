import { dbRequest, json } from './_lib/supabase.js';

export default async function handler(_req, res) {
  try {
    await dbRequest('products', { query: 'select=id&limit=1' });
    return json(res, 200, { status: 'ok', service: 'Zion Modern Interiors API', database: 'connected' });
  } catch (error) {
    console.error('Supabase health check failed:', error.message, error.code || '');
    return json(res, 503, {
      status: 'error',
      service: 'Zion Modern Interiors API',
      database: 'unavailable',
      code: error.code || undefined,
      message: error.code === 'PGRST205'
        ? 'The products table is missing. Run supabase/schema.sql in the Supabase project configured in Vercel.'
        : 'Check SUPABASE_URL, SUPABASE_SECRET_KEY, and the Supabase database connection.'
    });
  }
}
