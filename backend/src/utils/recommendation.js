function normalizeText(value = "") {
  return String(value).toLowerCase();
}

export function scoreRecommendations(productList, { query = "", budget = "", preferences = {} } = {}) {
  const searchTerms = normalizeText(query)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2);

  const maxBudget = Number(budget || preferences.budget) || 0;
  const preferredWords = normalizeText(preferences.brands || preferences.other)
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length > 2);

  return productList
    .map((product) => {
      const text = normalizeText(
        `${product.name} ${product.category || ""} ${product.description || ""} ${Object.values(product.attributes || {}).join(" ")}`
      );

      const featureFit = searchTerms.length
        ? searchTerms.filter((term) => text.includes(term)).length / searchTerms.length
        : 0.65;

      const budgetFit = maxBudget
        ? product.price <= maxBudget
          ? 1
          : Math.max(0, maxBudget / product.price)
        : 0.7;

      const ratingFit = Math.min(1, (Number(product.rating) || 0) / 5);
      const preferenceFit = preferredWords.length
        ? preferredWords.some((word) => text.includes(word))
          ? 1
          : 0.4
        : 0.6;
      const availability = product.stock === undefined ? 0.6 : Number(product.stock) > 0 ? 1 : 0;

      const score = Math.round(
        (budgetFit * 0.3 + featureFit * 0.3 + ratingFit * 0.2 + preferenceFit * 0.1 + availability * 0.1) * 100
      );

      const reasons = [];
      if (maxBudget && product.price <= maxBudget) reasons.push("within your budget");
      if (searchTerms.some((term) => text.includes(term))) reasons.push("matches your search");
      if (product.rating >= 4) reasons.push(`rated ${product.rating}/5`);
      if (product.stock > 0) reasons.push("in stock");
      if (!reasons.length) reasons.push("good overall catalog fit");

      return { product, score, reasons };
    })
    .sort((a, b) => b.score - a.score);
}
