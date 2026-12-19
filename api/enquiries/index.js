import { dbRequest, json, adminAuthorized, handleError } from '../_lib/supabase.js';

export default async function handler(req, res) {
  try {
    if (req.method === 'POST') {
      const { name, phone, email, city, interest, message, tracking = {} } = req.body || {};
      if (!String(name || '').trim() || !String(phone || '').trim() || !String(interest || '').trim()) {
        return json(res, 400, { message: 'Name, phone and interest are required.' });
      }
      const rows = await dbRequest('enquiries', {
        method: 'POST',
        body: {
          name: String(name).trim(), phone: String(phone).trim(),
          email: String(email || '').trim() || null, city: String(city || '').trim() || null,
          interest: String(interest).trim(), message: String(message || '').trim() || null,
          tracking: tracking && typeof tracking === 'object' ? tracking : {}
        },
        prefer: 'return=representation'
      });
      return json(res, 201, { message: 'Thank you. Your enquiry has been received.', id: rows[0]?.id });
    }
    if (req.method === 'GET') {
      if (!(await adminAuthorized(req))) return json(res, 401, { message: 'Admin authentication required.' });
      const rows = await dbRequest('enquiries', { query: 'select=*&order=created_at.desc&limit=200' });
      return json(res, 200, (rows || []).map(row => ({ ...row, _id: row.id, createdAt: row.created_at, updatedAt: row.updated_at })));
    }
    res.setHeader('Allow', 'GET, POST');
    return json(res, 405, { message: 'Method not allowed.' });
  } catch (error) { return handleError(res, error); }
}
