import { productsById } from "../../src/data/products.js";

// calculate sustainability score
function calculateScore(carbonEmission) {
  const score = 100 - carbonEmission * 10;
  return Math.max(0, Math.round(score));
}

// classify emission
function classifyEmission(carbonEmission) {
  if (carbonEmission <= 2) return "Low Emission";
  if (carbonEmission <= 5) return "Medium Emission";
  return "High Emission";
}

export function predictProduct(req, res) {
  const id = parseInt(req.params.id);
  const product = productsById[id];

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const score = calculateScore(product.carbonEmission);
  const classification = classifyEmission(product.carbonEmission);

  res.json({
    product: product.name,
    carbonEmission: product.carbonEmission,
    sustainabilityScore: score,
    classification: classification
  });
}