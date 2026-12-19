import { catalog } from '../_lib/catalog.js';
import { dbRequest, json, adminAuthorized, toClient, toDatabase, handleError } from '../_lib/supabase.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const params = new URLSearchParams({ select: '*', order: 'featured.desc,created_at.desc' });
      if (req.query?.category) params.set('category', `eq.${req.query.category}`);
      let rows = await dbRequest('products', { query: params.toString() });
      if ((!rows || rows.length === 0) && !req.query?.category) {
        const seedRows = catalog.map(([name, category, description, image]) => ({
          name,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          category,
          description,
          image,
          gallery: [],
          features: [],
          specifications: {},
          source_url: 'https://www.aiswindows.com/solutions',
          featured: false
        }));
        rows = await dbRequest('products', { method: 'POST', body: seedRows, prefer: 'return=representation' });
      }
      return json(res, 200, (rows || []).map(toClient));
    }
    if (req.method === 'POST') {
      if (!(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
      const row = await dbRequest('products', { method: 'POST', body: toDatabase(req.body || {}), prefer: 'return=representation' });
      return json(res, 201, toClient(row[0]));
    }
    res.setHeader('Allow', 'GET, POST');
    return json(res, 405, { message: 'Method not allowed.' });
  } catch (error) { return handleError(res, error); }
}
