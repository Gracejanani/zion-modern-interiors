import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { supabase, isSupabaseConfigured } from './lib/supabase.js';
import projectRoutes from './routes/projects.js';
import enquiryRoutes from './routes/enquiries.js';

const app = express();
app.use(helmet());
const allowedOrigins = (process.env.CLIENT_ORIGIN || '').split(',').map(x => x.trim()).filter(Boolean);
app.use(cors({ origin: allowedOrigins.length ? allowedOrigins : true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 120 }));

app.get('/api/health', async (_req, res) => {
  if (!isSupabaseConfigured) return res.status(503).json({ status: 'error', service: 'Zion Modern Interiors API', database: 'not_configured' });
  const { error } = await supabase.from('products').select('id', { count: 'exact', head: true });
  if (error) {
    console.error('Supabase health check failed:', error.message);
    return res.status(503).json({ status: 'error', service: 'Zion Modern Interiors API', database: 'unavailable' });
  }
  return res.json({ status: 'ok', service: 'Zion Modern Interiors API', database: 'connected' });
});

app.use('/api', (_req, res, next) => {
  if (!isSupabaseConfigured) return res.status(503).json({ message: 'Supabase is not configured. Add SUPABASE_URL and SUPABASE_SECRET_KEY to the server environment.' });
  next();
});
app.use('/api/projects', projectRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});
export default app;
if (process.env.VERCEL !== '1') {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log('Zion API listening on ' + port));
}
