import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "./product/ProductCard";

export default function BudgetOptimizer() {
  const [budget, setBudget] = useState(""); const [needs, setNeeds] = useState(""); const [products, setProducts] = useState([]); const [results, setResults] = useState([]); const [notice, setNotice] = useState("");
  useEffect(() => { getProducts().then(setProducts); }, []);
  const optimize = (e) => { e.preventDefault(); const cap = Number(budget); const terms = needs.toLowerCase().split(/[\s,]+/).filter((t) => t.length > 2); if (!cap || !terms.length) return setNotice("Enter a budget and at least one shopping need.");
    const chosen = []; let remaining = cap;
    for (const term of terms) { const match = products.filter((p) => !chosen.includes(p) && Number(p.price) <= remaining && `${p.name} ${p.category} ${p.description} ${Object.values(p.attributes || {}).join(" ")}`.toLowerCase().includes(term)).sort((a,b)=>(b.rating || 0)-(a.rating || 0))[0]; if (match) { chosen.push(match); remaining -= Number(match.price); } }
    setResults(chosen); setNotice(chosen.length ? `Selected ${chosen.length} matching product${chosen.length === 1 ? "" : "s"}; total ₹${(cap - remaining).toLocaleString("en-IN")} of ₹${cap.toLocaleString("en-IN")}. This uses catalog keyword matching.` : "No matching combination was found under this budget. Try broader needs or adjust your budget.");
  };
  return <main className="max-w-5xl mx-auto p-5 py-10"><h1 className="text-3xl font-bold">Smart budget optimizer</h1><p className="text-gray-600 mt-2 mb-6">Enter multiple items and a total budget. Suggestions use the catalog and stay within your limit.</p><form onSubmit={optimize} className="bg-white border rounded-xl p-6 grid md:grid-cols-2 gap-5"><label>Budget in ₹<input required type="number" min="1" value={budget} onChange={(e)=>setBudget(e.target.value)} placeholder="3000" className="block w-full border rounded-lg p-3 mt-1"/></label><label>What do you need?<textarea required value={needs} onChange={(e)=>setNeeds(e.target.value)} placeholder="shoes, bottle, backpack" className="block w-full border rounded-lg p-3 mt-1"/></label><button className="md:col-span-2 rounded-lg bg-indigo-600 text-white p-3">Find a combination</button></form>{notice && <p role="status" className="mt-5 rounded-lg bg-indigo-50 p-4">{notice}</p>}{results.length > 0 && <section className="mt-8"><h2 className="text-2xl font-bold mb-4">Suggested products</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{results.map((p)=><ProductCard key={p.id || p._id} product={p}/>)}</div></section>}</main>;
}
