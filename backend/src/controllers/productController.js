import { products } from "../data/products.js";
import { scoreRecommendations } from "../utils/recommendation.js";

export function getProducts(req, res) {
  const { search = "", category = "All", maxPrice = "" } = req.query;
  let result = [...products];

  if (search) {
    const query = String(search).toLowerCase();
    result = result.filter((product) => {
      const haystack = `${product.name} ${product.category || ""} ${product.description || ""} ${Object.values(product.attributes || {}).join(" ")}`.toLowerCase();
      return haystack.includes(query);
    });
  }

  if (category && category !== "All") {
    result = result.filter((product) => product.category === category);
  }

  if (maxPrice) {
    const limit = Number(maxPrice);
    result = result.filter((product) => Number(product.price) <= limit);
  }

  return res.json({ products: result });
}

export function getProductById(req, res) {
  const product = products.find((item) => String(item.id) === String(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.json({ product });
}

export function getRecommendations(req, res) {
  const { search = "", budget = "", preferences = {} } = req.query;
  const parsedPreferences = typeof preferences === "string" ? JSON.parse(preferences) : preferences;
  const rankedProducts = scoreRecommendations(products, {
    query: String(search),
    budget: String(budget),
    preferences: parsedPreferences,
  });

  return res.json({
    recommendations: rankedProducts.map(({ product, score, reasons }) => ({
      ...product,
      recommendationScore: score,
      recommendationReason: reasons.join(", "),
    })),
  });
}
