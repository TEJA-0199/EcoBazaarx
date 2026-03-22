export function calcImpact(cartItems, productsById) {
  const totals = {
    co2Saved: 0,
    plasticSaved: 0,
    co2Emitted: 0,
    treeEquivalent: 0,
  }

  for (const item of cartItems || []) {
    const product = productsById[item.productId]
    if (!product) continue
    const qty = Math.max(1, Number(item.qty) || 1)

    totals.co2Saved += (Number(product.carbonSaved) || 0) * qty
    totals.plasticSaved += (Number(product.plasticSaved) || 0) * qty
    totals.co2Emitted += (Number(product.carbonEmission) || 0) * qty
  }

  totals.co2Saved = round2(totals.co2Saved)
  totals.plasticSaved = round2(totals.plasticSaved)
  totals.co2Emitted = round2(totals.co2Emitted)
  totals.treeEquivalent = round2(totals.co2Saved / 21)

  return totals
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100
}

