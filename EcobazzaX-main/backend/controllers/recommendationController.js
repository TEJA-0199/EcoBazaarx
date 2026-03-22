import { productsById } from "../../src/data/products.js";

export function getRecommendation(req, res) {
  const id = parseInt(req.params.id);
  const product = productsById[id];

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  if (!product.sustainableAltId) {
    return res.json({
      product: product.name,
      message: "This product is already eco-friendly. No alternative needed."
    });
  }

  const alternative = productsById[product.sustainableAltId];

  res.json({
    product: product.name,
    carbonEmission: product.carbonEmission,
    recommendedAlternative: {
      name: alternative.name,
      carbonEmission: alternative.carbonEmission,
      ecoScore: alternative.ecoScore
    }
  });
}