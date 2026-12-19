import { dbRequest, json, adminAuthorized, toClient, toDatabase, handleError } from './_lib/supabase.js';

export default async function handler(req, res) {
  try {
    const id = req.query?.id;
    if (req.method === 'GET') {
      const params = new URLSearchParams({ select: '*', order: 'featured.desc,created_at.desc' });
      if (req.query?.category) params.set('category', `eq.${req.query.category}`);
      const rows = await dbRequest('products', { query: params.toString() });
      return json(res, 200, (rows || []).map(toClient));
    }

    if (!['POST', 'PUT', 'DELETE'].includes(req.method)) {
      res.setHeader('Allow', 'GET, POST, PUT, DELETE');
      return json(res, 405, { message: 'Method not allowed.' });
    }

    if (!(await adminAuthorized(req))) {
      return json(res, 401, { message: 'Your administrator session is not authorised. Please sign in again.' });
    }

    if (req.method === 'POST') {
      const rows = await dbRequest('products', {
        method: 'POST',
        body: toDatabase(req.body || {}),
        prefer: 'return=representation'
      });
      return json(res, 201, toClient(rows[0]));
    }

    if (!id) return json(res, 400, { message: 'Project ID is required.' });

    if (req.method === 'PUT') {
      const rows = await dbRequest('products', {
        method: 'PATCH',
        query: `id=eq.${encodeURIComponent(id)}&select=*`,
        body: toDatabase(req.body || {}),
        prefer: 'return=representation'
      });
      if (!rows?.length) return json(res, 404, { message: 'Project not found.' });
      return json(res, 200, toClient(rows[0]));
    }

    const rows = await dbRequest('products', {
      method: 'DELETE',
      query: `id=eq.${encodeURIComponent(id)}&select=id`,
      prefer: 'return=representation'
    });
    if (!rows?.length) return json(res, 404, { message: 'Project not found.' });
    return json(res, 200, { message: 'Project deleted.' });
  } catch (error) {
    return handleError(res, error);
  }
}
