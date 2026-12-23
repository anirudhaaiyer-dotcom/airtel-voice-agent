import { neon } from '@neondatabase/serverless';
export const sql = neon(process.env.DATABASE_URL);
export const authed = (req, res) => {
  if (req.headers['x-dash-password'] === process.env.DASHBOARD_PASSWORD) return true;
  res.status(401).json({ error: 'password required' }); return false;
};
