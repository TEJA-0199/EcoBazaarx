import { productsById } from '../data/products'

// This module represents a thin client around an AI backend.
// For now it computes deterministic suggestions on the client but
// preserves a clean service interface suitable for a real API.

export async function requestSustainabilityAdvice(payload) {
  // In a real integration, this would be:
  // const res = await fetch('/api/ai-advisor', { method: 'POST', body: JSON.stringify(payload) })
  // return await res.json()

  const { items } = payload

  const suggestions = []
  let totalReduction = 0

  for (const item of items) {
    const current = productsById[item.productId]
    if (!current) continue
    const altId = current.sustainableAltId
    const alt = altId ? productsById[altId] : null
    if (!alt) continue

    const currentEmission = Number(current.carbonEmission) || 0
    const altEmission = Number(alt.carbonEmission) || 0
    if (altEmission >= currentEmission) continue

    const qty = Math.max(1, Number(item.qty) || 1)
    const delta = (currentEmission - altEmission) * qty
    if (delta <= 0) continue

    const roundedDelta = Math.round(delta * 100) / 100
    totalReduction += delta

    suggestions.push({
      id: `${item.productId}_${alt.id}`,
      type: 'swap',
      fromProductId: item.productId,
      toProductId: alt.id,
      quantity: qty,
      co2Reduction: roundedDelta,
      rule: 'SWAP_TO_SUSTAINABLE_ALTERNATIVE',
    })
  }

  totalReduction = Math.round(totalReduction * 100) / 100

  const response = {
    suggestions,
    totalReduction,
    explanation: 'RULE_BASED_CART_OPTIMIZATION',
  }

  await new Promise((resolve) => setTimeout(resolve, 420))

  return response
}

