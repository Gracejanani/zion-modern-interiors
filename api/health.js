import { dbRequest, json, handleError } from './_lib/supabase.js';

export default async function handler(_req, res) {
  try {
    await dbRequest('products', { query: 'select=id&limit=1' });
    return json(res, 200, { status: 'ok', service: 'Zion Modern Interiors API', database: 'connected' });
  } catch (error) {
    console.error('Supabase health check failed:', error.message);
    return json(res, 503, {
      status: 'error',
      service: 'Zion Modern Interiors API',
      database: 'unavailable',
      message: 'Check SUPABASE_URL, SUPABASE_SECRET_KEY, and run supabase/schema.sql in the matching Supabase project.'
    });
  }
}
