const getConfig = () => ({
  url: (process.env.SUPABASE_URL || '').replace(/\/$/, ''),
  key: process.env.SUPABASE_SECRET_KEY || '',
  publicKey: process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || ''
});

export function json(res, status, payload) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  return res.status(status).json(payload);
}

export async function adminAuthorized(req) {
  const { url, key, publicKey } = getConfig();
  const token = String(req.headers.authorization || '').replace(/^Bearer\\s+/i, '');
  if (!url || !key || !publicKey || !token) return false;
  try {
    const authResponse = await fetch(`${url}/auth/v1/user`, {
      headers: { apikey: publicKey, Authorization: `Bearer ${token}` }
    });
    if (!authResponse.ok) return false;
    const user = await authResponse.json();
    if (!user?.id) return false;
    const admins = await dbRequest('admin_users', {
      query: `select=user_id&user_id=eq.${encodeURIComponent(user.id)}&limit=1`
    });
    return Array.isArray(admins) && admins.length === 1;
  } catch {
    return false;
  }
}

export async function dbRequest(table, { method = 'GET', query = '', body, prefer } = {}) {
  const { url, key } = getConfig();
  if (!url || !key) {
    const error = new Error('Server database configuration is missing SUPABASE_URL or SUPABASE_SECRET_KEY.');
    error.status = 503;
    throw error;
  }
  const response = await fetch(`${url}/rest/v1/${table}${query ? `?${query}` : ''}`, {
    method,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(prefer ? { Prefer: prefer } : {})
    },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    const message = typeof data === 'object' && data?.message ? data.message : `Supabase request failed (HTTP ${response.status}).`;
    const error = new Error(message);
    error.status = response.status === 404 ? 503 : response.status;
    error.code = data?.code;
    throw error;
  }
  return data;
}

export function toClient(row) {
  return { ...row, _id: row.id, sourceUrl: row.source_url, createdAt: row.created_at, updatedAt: row.updated_at };
}

export function toDatabase(body) {
  const name = String(body?.name || '').trim();
  if (!name) {
    const error = new Error('Product name is required.');
    error.status = 400;
    throw error;
  }
  return {
    name,
    slug: String(body.slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')),
    category: String(body.category || 'Other'),
    description: String(body.description || ''),
    image: String(body.image || ''),
    video_url: String(body.video_url || ''),
    before_image: String(body.before_image || ''),
    after_image: String(body.after_image || ''),
    gallery: Array.isArray(body.gallery) ? body.gallery : [],
    features: Array.isArray(body.features) ? body.features : [],
    specifications: body.specifications && typeof body.specifications === 'object' ? body.specifications : {},
    source_url: String(body.sourceUrl || 'https://www.aiswindows.com/solutions'),
    featured: Boolean(body.featured),
    updated_at: new Date().toISOString()
  };
}

export function handleError(res, error) {
  console.error('ZION API error:', error.message);
  return json(res, error.status || 500, {
    message: error.status === 503
      ? 'Database is not ready. Check Supabase project URL, secret key, and run supabase/schema.sql.'
      : error.message || 'Unexpected server error.',
    code: error.code || undefined
  });
}
