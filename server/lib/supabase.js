import { createClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const secretKey = process.env.SUPABASE_SECRET_KEY;

export const isSupabaseConfigured = Boolean(url && secretKey);
export const supabase = isSupabaseConfigured
  ? createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    })
  : null;

export async function adminAuthorized(req) {
  const token = String(req.headers.authorization || '').replace(/^Bearer\\s+/i, '');
  if (!token || !supabase) return false;
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user?.id) return false;
  const { data, error: adminError } = await supabase
    .from('admin_users').select('user_id').eq('user_id', user.id).maybeSingle();
  return !adminError && Boolean(data);
}
