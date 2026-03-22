import { pool } from '../config/db.js'

export async function healthCheck(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok')
    const dbOk = Array.isArray(rows) && rows[0]?.ok === 1
    res.json({
      status: 'ok',
      db: dbOk ? 'up' : 'unknown',
    })
  } catch (err) {
    next(err)
  }
}

