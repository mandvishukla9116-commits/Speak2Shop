import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/product/ProductCard";
import { getProducts } from "../services/productService";
import { scoreRecommendations } from "../services/recommendationService";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState("recommended");
  const search = searchParams.get("search") || "";

  useEffect(() => {
    let active = true;
    getProducts().then((items) => { if (active) { setProducts(items); setError(""); } }).catch(() => { if (active) setError("Products could not be loaded."); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const categories = ["All", ...new Set(products.map((p) => p.category).filter(Boolean))];
  const visible = useMemo(() => {
    let list = products.filter((p) => `${p.name} ${p.category || ""} ${p.description || ""} ${Object.values(p.attributes || {}).join(" ")}`.toLowerCase().includes(search.toLowerCase()));
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (maxPrice) list = list.filter((p) => Number(p.price) <= Number(maxPrice));
    if (sort === "recommended") {
      const preferences = JSON.parse(localStorage.getItem("preferences") || "{}");
      return scoreRecommendations(list, { query: search, budget: maxPrice, preferences }).map(({ product, score, reasons }) => ({ ...product, recommendationScore: score, recommendationReason: reasons.join(", ") }));
    }
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [products, search, category, maxPrice, sort]);

  return <section className="max-w-7xl mx-auto px-5 py-10"><div className="flex flex-wrap items-end justify-between gap-4 mb-7"><div><h1 className="text-3xl font-bold">{search ? `Results for “${search}”` : "Shop products"}</h1><p className="text-gray-600 mt-1">{visible.length} products found</p></div>
    <div className="flex flex-wrap gap-3"><label className="text-sm">Category<select aria-label="Filter by category" value={category} onChange={(e) => setCategory(e.target.value)} className="block border rounded-lg p-2">{categories.map((c) => <option key={c}>{c}</option>)}</select></label><label className="text-sm">Max price<input aria-label="Maximum price" type="number" min="0" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Any" className="block w-28 border rounded-lg p-2"/></label><label className="text-sm">Sort by<select aria-label="Sort products" value={sort} onChange={(e) => setSort(e.target.value)} className="block border rounded-lg p-2"><option value="recommended">Recommended</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="rating">Top rated</option></select></label></div></div>
    {sort === "recommended" && visible.length > 0 && <p className="text-sm text-gray-600 mb-4">Recommended using budget fit, search match, rating, saved preferences, and stock.</p>}
    {loading ? <p role="status">Loading products…</p> : error ? <p role="alert">{error}</p> : visible.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">{visible.map((p) => <ProductCard key={p._id || p.id} product={p} recommendationReason={p.recommendationReason} recommendationScore={p.recommendationScore}/>)}</div> : <p className="rounded-xl bg-white p-8 text-gray-600">No products match these filters. Try changing your search or price limit.</p>}
  </section>;
}
