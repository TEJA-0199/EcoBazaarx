import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool } from '../config/db.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

async function run() {
  const sqlPath = path.join(__dirname, '..', 'migrations', '001_init.sql')
  const sql = await readFile(sqlPath, 'utf8')
  const statements = sql
    .split(/;\s*$/m)
    .map((s) => s.trim())
    .filter((s) => s.length && !s.startsWith('--'))

  for (const statement of statements) {
    // eslint-disable-next-line no-await-in-loop
    await pool.query(statement)
  }
  // eslint-disable-next-line no-console
  console.log('Migration 001_init.sql applied successfully.')
  await pool.end()
}

run().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Migration failed:', err)
  process.exit(1)
})

