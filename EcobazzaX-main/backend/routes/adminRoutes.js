import { Router } from 'express'
import { authMiddleware, authorize } from '../middleware/authMiddleware.js'
import { query } from '../config/dbUtil.js'

const router = Router()

/* =========================
   USERS
========================= */

router.get('/admin/users', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {
    const users = await query(
      `SELECT id,
              name,
              email,
              role,
              carbon_budget,
              sustainability_streak,
              total_co2_saved,
              total_plastic_saved,
              eco_points,
              created_at
       FROM users
       ORDER BY created_at DESC`
    )

    console.log('ADMIN: fetched users', users.length)

    return res.json({
      status: 'ok',
      users
    })
  } catch (err) {
    return next(err)
  }
})


router.put('/admin/users/:id/role', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {
    const { role } = req.body || {}

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid role'
      })
    }

    await query(
      `UPDATE users
       SET role = ?
       WHERE id = ?`,
      [role, req.params.id]
    )

    console.log('ADMIN: updated user role', req.params.id)

    return res.json({ status: 'ok' })
  } catch (err) {
    return next(err)
  }
})


/* =========================
   ORDERS
========================= */

router.get('/admin/orders', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {
    const orders = await query(
      `SELECT
        o.id,
        o.user_id,
        u.name AS user_name,
        u.email AS user_email,
        o.total_price,
        o.total_co2,
        o.total_plastic_saved,
        o.created_at
      FROM orders o
      JOIN users u ON u.id = o.user_id
      ORDER BY o.created_at DESC`
    )

    console.log('ADMIN: fetched orders', orders.length)

    return res.json({
      status: 'ok',
      orders
    })
  } catch (err) {
    return next(err)
  }
})


/* =========================
   ANALYTICS
========================= */

router.get('/admin/analytics', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {

    const [summary] = await query(
      `SELECT
        COUNT(*) AS totalOrders,
        COALESCE(SUM(total_price),0) AS totalRevenue,
        COALESCE(SUM(total_co2),0) AS totalCarbonEmission,
        COALESCE(SUM(total_plastic_saved),0) AS totalPlasticSaved
      FROM orders`
    )

    const [ecoRow] = await query(
      `SELECT
        AVG(
          CASE eco_score
            WHEN 'A' THEN 5
            WHEN 'B' THEN 4
            WHEN 'C' THEN 3
            WHEN 'D' THEN 2
            WHEN 'E' THEN 1
          END
        ) AS avgScore
      FROM products`
    )

    const [sustainableRow] = await query(
      `SELECT
        COALESCE(SUM(oi.quantity),0) AS sustainableCount
      FROM order_items oi
      JOIN products p ON p.id = oi.product_id
      WHERE p.eco_score IN ('A','B')`
    )

    const response = {
      totalOrders: Number(summary?.totalOrders || 0),
      totalRevenue: Number(summary?.totalRevenue || 0),
      totalCarbonEmission: Number(summary?.totalCarbonEmission || 0),
      totalPlasticSaved: Number(summary?.totalPlasticSaved || 0),
      averageEcoScore: Number(ecoRow?.avgScore || 0),
      totalSustainableProductsPurchased: Number(sustainableRow?.sustainableCount || 0),
    }

    console.log('ADMIN: analytics', response)

    return res.json({
      status: 'ok',
      analytics: response
    })

  } catch (err) {
    return next(err)
  }
})


/* =========================
   PRODUCTS
========================= */

router.get('/admin/products', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {

    const products = await query(
      `SELECT
        id,
        name,
        category,
        price,
        eco_score,
        carbon_emission,
        description,
        created_at
      FROM products
      ORDER BY created_at DESC`
    )

    console.log('ADMIN: fetched products', products.length)

    return res.json({
      status: 'ok',
      products
    })

  } catch (err) {
    return next(err)
  }
})


router.post('/admin/products', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {

    const { name, category, price, eco_score, carbon_emission, description } = req.body || {}

    if (!name || !category || price == null || !eco_score) {
      return res.status(400).json({
        status: 'error',
        message: 'Missing required fields'
      })
    }

    const result = await query(
      `INSERT INTO products
      (name, category, price, eco_score, carbon_emission, description, created_at)
      VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [name, category, price, eco_score, carbon_emission || 0, description || null]
    )

    console.log('ADMIN: created product', result.insertId)

    return res.status(201).json({
      status: 'ok',
      id: result.insertId
    })

  } catch (err) {
    return next(err)
  }
})


router.put('/admin/products/:id', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {

    const { name, category, price, eco_score, carbon_emission, description } = req.body || {}

    await query(
      `UPDATE products
      SET name = ?, category = ?, price = ?, eco_score = ?, carbon_emission = ?, description = ?
      WHERE id = ?`,
      [name, category, price, eco_score, carbon_emission, description, req.params.id]
    )

    console.log('ADMIN: updated product', req.params.id)

    return res.json({ status: 'ok' })

  } catch (err) {
    return next(err)
  }
})


router.delete('/admin/products/:id', authMiddleware, authorize('admin'), async (req, res, next) => {
  try {

    await query(
      `DELETE FROM products WHERE id = ?`,
      [req.params.id]
    )

    console.log('ADMIN: deleted product', req.params.id)

    return res.json({ status: 'ok' })

  } catch (err) {
    return next(err)
  }
})


export default router