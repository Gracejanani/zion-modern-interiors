import { dbRequest, json, adminAuthorized, toClient, toDatabase, handleError } from '../_lib/supabase.js';

export default async function handler(req, res) {
  try {
    const id = req.query?.id;
    if (!id) return json(res, 400, { message: 'Product ID is required.' });
    if (!(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
    if (req.method === 'PUT') {
      const rows = await dbRequest('products', { method: 'PATCH', query: `id=eq.${encodeURIComponent(id)}&select=*`, body: toDatabase(req.body || {}), prefer: 'return=representation' });
      if (!rows?.length) return json(res, 404, { message: 'Product not found.' });
      return json(res, 200, toClient(rows[0]));
    }
    if (req.method === 'DELETE') {
      const rows = await dbRequest('products', { method: 'DELETE', query: `id=eq.${encodeURIComponent(id)}&select=id`, prefer: 'return=representation' });
      if (!rows?.length) return json(res, 404, { message: 'Product not found.' });
      return json(res, 200, { message: 'Product deleted.' });
    }
    res.setHeader('Allow', 'PUT, DELETE');
    return json(res, 405, { message: 'Method not allowed.' });
  } catch (error) { return handleError(res, error); }
}
