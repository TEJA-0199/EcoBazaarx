import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { pool } from '../config/db.js'

const {
  JWT_SECRET = 'dev-secret',
  JWT_EXPIRES_IN = '7d',
} = process.env

export async function signup(req, res, next) {
  console.log("🔥 Signup route triggered");
  try {
    const { name, email, password } = req.body || {}

    if (!email || !password || !name) {
      return res.status(400).json({
        status: 'error',
        message: 'Name, email and password are required.'
      })
    }

    const normalizedEmail = String(email).trim().toLowerCase()
    const trimmedName = String(name).trim()

    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [normalizedEmail],
    )

    if (existing.length > 0) {
      return res.status(409).json({
        status: 'error',
        message: 'Email already registered.'
      })
    }

    const passwordHash = await bcrypt.hash(String(password), 10)

    const [result] = await pool.execute(
      `INSERT INTO users (
        name,
        email,
        password_hash,
        carbon_budget,
        sustainability_streak,
        total_co2_saved,
        total_plastic_saved,
        eco_points,
        created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        trimmedName,
        normalizedEmail,
        passwordHash,
        null, // carbon_budget
        0, // sustainability_streak
        0, // total_co2_saved
        0, // total_plastic_saved
        0, // eco_points
      ],
    )

    const user = {
      id: result.insertId,
      name: trimmedName,
      email: normalizedEmail,
    }

    return res.status(201).json({
      status: 'ok',
      user,
    })
  } catch (err) {
    return next(err)
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body || {}

    if (!email || !password) {
      return res.status(400).json({
        status: 'error',
        message: 'Email and password are required.'
      })
    }

    const normalizedEmail = String(email).trim().toLowerCase()

    const [rows] = await pool.execute(
      'SELECT id, name, email, role, password_hash FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail],
    )

    if (rows.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials.'
      })
    }

    const userRow = rows[0]

    const valid = await bcrypt.compare(
      String(password),
      userRow.password_hash
    )

    if (!valid) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials.'
      })
    }

    const token = jwt.sign(
      {
        sub: userRow.id,
        email: userRow.email,
        role: userRow.role,
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN },
    )

    return res.json({
      status: 'ok',
      token,
      user: {
        id: userRow.id,
        name: userRow.name,
        email: userRow.email,
        role: userRow.role,
      },
    })
  } catch (err) {
    return next(err)
  }
}