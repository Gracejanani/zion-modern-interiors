import { Router } from 'express';
import { supabase } from '../lib/supabase.js';
const router = Router();
router.post('/', async (req, res, next) => {
  try {
    const { name, phone, email, city, interest, message, tracking = {} } = req.body;
    if (!name?.trim() || !phone?.trim() || !interest?.trim()) return res.status(400).json({ message: 'Name, phone and interest are required.' });
    const { data, error } = await supabase.from('enquiries').insert({
      name: name.trim(), phone: phone.trim(), email: email?.trim() || null,
      city: city?.trim() || null, interest: interest.trim(), message: message?.trim() || null, tracking
    }).select('id').single();
    if (error) throw error;
    res.status(201).json({ message: 'Thank you. Your enquiry has been received.', id: data.id });
  } catch (e) { next(e); }
});
router.get('/', async (req, res, next) => {
  try {
    if (!process.env.ADMIN_API_KEY || req.header('x-admin-key') !== process.env.ADMIN_API_KEY) return res.status(401).json({ message: 'Unauthorized' });
    const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false }).limit(200);
    if (error) throw error;
    res.json((data || []).map(row => ({ ...row, _id: row.id, createdAt: row.created_at, updatedAt: row.updated_at })));
  } catch (e) { next(e); }
});
export default router;
