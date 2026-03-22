import { pool } from './db.js'

export async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params)
  return rows
}

export async function transaction(callback) {
  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()
    const result = await callback({
      query: async (sql, params = []) => {
        const [rows] = await connection.execute(sql, params)
        return rows
      },
      connection,
    })
    await connection.commit()
    return result
  } catch (err) {
    await connection.rollback()
    throw err
  } finally {
    connection.release()
  }
}

