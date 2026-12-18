import { createClient } from '@supabase/supabase-js';

export default async function handler(_req, res) {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    return res.status(503).json({ status: 'error', service: 'Zion Modern Interiors API', database: 'not_configured' });
  }
  try {
    const supabase = createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
    const { error } = await supabase.from('products').select('id', { count: 'exact', head: true });
    if (error) throw error;
    return res.status(200).json({ status: 'ok', service: 'Zion Modern Interiors API', database: 'connected' });
  } catch (error) {
    console.error('Supabase health check failed:', error.message);
    return res.status(503).json({ status: 'error', service: 'Zion Modern Interiors API', database: 'unavailable' });
  }
}
