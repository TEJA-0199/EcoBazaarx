import { query } from '../config/dbUtil.js'

export async function getProfile(req, res, next) {
  try {
    const userId = req.user.id
    const rows = await query(
      `SELECT id, name, email, role,
              carbon_budget,
              sustainability_streak,
              total_co2_saved,
              total_plastic_saved,
              eco_points,
              created_at
       FROM users
       WHERE id = ?
       LIMIT 1`,
      [userId],
    )

    if (!rows.length) {
      return res.status(404).json({ status: 'error', message: 'User not found.' })
    }

    const user = rows[0]
    return res.json({ status: 'ok', user })
  } catch (err) {
    return next(err)
  }
}

