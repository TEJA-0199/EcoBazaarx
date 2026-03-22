import { query } from '../config/dbUtil.js'

const LOW_THRESHOLD = 2 // kg CO₂e
const MEDIUM_THRESHOLD = 10 // kg CO₂e

function classifyEmission(totalEmission) {
  if (totalEmission < LOW_THRESHOLD) return 'Low Emission'
  if (totalEmission <= MEDIUM_THRESHOLD) return 'Medium Emission'
  return 'High Emission'
}

function deriveEcoScore(totalEmission) {
  if (totalEmission < 2) return 'A' // very sustainable
  if (totalEmission <= 5) return 'B' // sustainable
  if (totalEmission <= 10) return 'C' // moderate
  if (totalEmission <= 20) return 'D' // high emission
  return 'E' // very high emission
}

const factorCache = new Map()

async function getEmissionFactors(category) {
  const key = String(category || '').toLowerCase()
  if (!key) {
    throw new Error('Category is required to calculate emissions.')
  }

  if (factorCache.has(key)) return factorCache.get(key)

  const rows = await query(
    `SELECT co2_factor, plastic_factor
     FROM emission_factors
     WHERE category = ?
     LIMIT 1`,
    [key]
  )

  const [row] = rows
  if (!row) {
    throw new Error(`No emission factors configured for category "${key}".`)
  }

  const factors = {
    co2Factor: Number(row.co2_factor) || 0,
    plasticFactor: Number(row.plastic_factor) || 0,
  }

  factorCache.set(key, factors)
  return factors
}

async function fetchProductsByIds(ids) {
  if (!ids.length) return new Map()

  const placeholders = ids.map(() => '?').join(',')
  const rows = await query(
    `SELECT id, name, category, price, eco_score, carbon_emission
     FROM products
     WHERE id IN (${placeholders})`,
    ids
  )

  const map = new Map()
  for (const row of rows) {
    map.set(row.id, row)
  }
  return map
}

export async function calculateProductEmission(product, quantity = 1) {
  if (!product) {
    throw new Error('Product is required to calculate emissions.')
  }

  const qty = Math.max(1, Number(quantity) || 1)
  const category = product.category || product.Category || null

  const { co2Factor, plasticFactor } = await getEmissionFactors(category)

  const co2 = co2Factor * qty
  const plasticImpact = plasticFactor * qty
  const totalEmission = co2 + plasticImpact

  const sustainabilityCategory = classifyEmission(totalEmission)
  const ecoScore = deriveEcoScore(totalEmission)

  return {
    productId: product.id,
    quantity: qty,
    co2,
    plasticImpact,
    totalEmission,
    ecoScore,
    sustainabilityCategory,
  }
}

export async function calculateCartEmission(cartItems) {
  const items = Array.isArray(cartItems) ? cartItems : []
  if (!items.length) {
    return {
      items: [],
      totalCo2: 0,
      totalPlasticImpact: 0,
      totalEmission: 0,
      ecoScore: 'A',
      sustainabilityCategory: 'Low Emission',
    }
  }

  const ids = Array.from(new Set(items.map((i) => Number(i.productId)).filter(Boolean)))
  const productsById = await fetchProductsByIds(ids)

  let totalCo2 = 0
  let totalPlasticImpact = 0

  const detailed = []

  for (const item of items) {
    const productId = Number(item.productId)
    const qty = Math.max(1, Number(item.qty ?? item.quantity) || 1)
    const product = productsById.get(productId)
    if (!product) continue

    const result = await calculateProductEmission(product, qty)

    totalCo2 += result.co2
    totalPlasticImpact += result.plasticImpact

    detailed.push(result)
  }

  const totalEmission = totalCo2 + totalPlasticImpact
  const sustainabilityCategory = classifyEmission(totalEmission)
  const ecoScore = deriveEcoScore(totalEmission)

  return {
    items: detailed,
    totalCo2,
    totalPlasticImpact,
    totalEmission,
    ecoScore,
    sustainabilityCategory,
  }
}

export async function calculateOrderEmission(orderItems) {
  // Currently identical to cart calculation but kept separate for clarity/extension.
  return calculateCartEmission(orderItems)
}

