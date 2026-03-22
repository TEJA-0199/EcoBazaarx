const ECO_SCORE_ORDER = ['A', 'B', 'C', 'D', 'E']

export function isHighEmissionProduct(product) {
  if (!product) return false
  const ecoScore = String(product.ecoScore || '').toUpperCase()
  const ecoIsPoor = ecoScore === 'D' || ecoScore === 'E'
  const emissionIsHigh = Number(product.carbonEmission) > 5
  return ecoIsPoor || emissionIsHigh
}

export function ecoScoreLabel(product) {
  return String(product?.ecoScore || '').toUpperCase()
}

export function ecoScoreTone(ecoScore) {
  const score = String(ecoScore || '').toUpperCase()
  if (score === 'A') return 'bg-eco-highlight text-eco-bg'
  if (score === 'B') return 'bg-eco-section text-eco-primary'
  if (score === 'C') return 'bg-eco-bg text-eco-primary border border-eco-section'
  if (score === 'D') return 'bg-eco-hover text-eco-bg'
  if (score === 'E') return 'bg-eco-primary text-eco-bg'
  return 'bg-eco-section text-eco-primary'
}

export function compareEcoScores(a, b) {
  const ai = ECO_SCORE_ORDER.indexOf(String(a || '').toUpperCase())
  const bi = ECO_SCORE_ORDER.indexOf(String(b || '').toUpperCase())
  if (ai === -1 && bi === -1) return 0
  if (ai === -1) return 1
  if (bi === -1) return -1
  return ai - bi
}

