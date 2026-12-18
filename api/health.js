export default async function handler(_req, res) {
  const url = process.env.SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secretKey) {
    return res.status(503).json({ status: 'error', service: 'Zion Modern Interiors API', database: 'not_configured' });
  }
  try {
    const response = await fetch(`${url.replace(/\\/$/, '')}/rest/v1/products?select=id&limit=1`, {
      headers: { apikey: secretKey, Authorization: `Bearer ${secretKey}` }
    });
    if (!response.ok) throw new Error(`Supabase returned HTTP ${response.status}`);
    return res.status(200).json({ status: 'ok', service: 'Zion Modern Interiors API', database: 'connected' });
  } catch (error) {
    console.error('Supabase health check failed:', error.message);
    return res.status(503).json({ status: 'error', service: 'Zion Modern Interiors API', database: 'unavailable' });
  }
}
