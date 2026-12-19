import { useContext } from "react";
import { Link } from "react-router-dom";
import { CompareContext } from "../context/CompareContext";
import { scoreRecommendations } from "../services/recommendationService";
export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useContext(CompareContext);
  if (!compareList.length) return <main className="max-w-5xl mx-auto p-8 py-16"><h1 className="text-3xl font-bold">Compare products</h1><p className="mt-3 text-gray-600">Choose products from the shop using the compare icon.</p><Link to="/products" className="inline-block mt-4 text-indigo-700">Browse products</Link></main>;
  const fields = [...new Set(compareList.flatMap((p) => Object.keys(p.attributes || {})))];
  const scores = scoreRecommendations(compareList).map((entry) => [entry.product._id || entry.product.id, entry]);
  const scoreById = Object.fromEntries(scores);
  return <main className="max-w-7xl mx-auto p-5 py-10"><div className="flex justify-between items-center mb-5"><h1 className="text-3xl font-bold">Compare products</h1><button onClick={clearCompare} className="text-rose-700">Clear all</button></div><div className="overflow-x-auto bg-white rounded-xl border"><table className="w-full min-w-[600px] text-left"><thead><tr><th className="p-4">Feature</th>{compareList.map((p) => <th key={p._id || p.id} className="p-4"><div>{p.name}</div><button className="text-sm text-rose-700" onClick={() => removeFromCompare(p._id || p.id)}>Remove</button></th>)}</tr></thead><tbody>{[["Recommendation score", (p) => `${scoreById[p._id || p.id].score}% · ${scoreById[p._id || p.id].reasons.join(", ")}`], ["Price", (p) => `₹${Number(p.price).toLocaleString("en-IN")}`], ["Rating", (p) => p.rating ? `⭐ ${p.rating}` : "Not rated"], ["Availability", (p) => p.stock > 0 ? `${p.stock} in stock` : "Check availability"], ...fields.map((f) => [f, (p) => p.attributes?.[f] || "—"])].map(([label, value]) => <tr key={label} className="border-t"><th className="p-4 capitalize">{label}</th>{compareList.map((p) => <td key={p._id || p.id} className="p-4">{value(p)}</td>)}</tr>)}</tbody></table></div><p className="text-sm text-gray-500 mt-4">Scores are a transparent rule-based estimate from available catalog data, not an AI model or product-specific performance benchmark.</p></main>;
}
