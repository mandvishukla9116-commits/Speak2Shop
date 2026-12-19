import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../hooks/useCart";
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductDetails() {
  const { id } = useParams(); const [product, setProduct] = useState(null); const [loading, setLoading] = useState(true); const { addToCart } = useCart(); const { toggleWishlist } = useContext(WishlistContext);
  useEffect(() => { getProductById(id).then(setProduct).finally(() => setLoading(false)); }, [id]);
  if (loading) return <p className="p-10 text-center">Loading product…</p>;
  if (!product) return <section className="max-w-3xl mx-auto p-10"><h1 className="text-2xl font-bold">Product not found</h1><Link className="text-indigo-700" to="/products">Back to products</Link></section>;
  return <main className="max-w-6xl mx-auto p-5 py-10 grid md:grid-cols-2 gap-10"><img src={product.image || "https://placehold.co/700x500?text=Product"} alt={product.name} className="w-full rounded-2xl object-cover max-h-[520px]" onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = "https://placehold.co/700x500?text=Product"; }}/><div><p className="text-indigo-700">{product.category || "Product"}</p><h1 className="text-3xl font-bold mt-2">{product.name}</h1><p className="mt-3 text-gray-600">⭐ {product.rating || "New"} · {product.stock > 0 ? `${product.stock} in stock` : "Stock availability varies"}</p><p className="text-3xl font-bold mt-6">₹{Number(product.price).toLocaleString("en-IN")}</p><p className="mt-5 text-gray-700">{product.description || "Product details are not available."}</p><dl className="mt-6 space-y-2">{Object.entries(product.attributes || {}).map(([k, v]) => <div key={k} className="flex gap-3"><dt className="font-semibold capitalize">{k}:</dt><dd>{v}</dd></div>)}</dl><div className="flex gap-3 mt-8"><button onClick={() => addToCart(product)} className="rounded-lg bg-indigo-600 px-5 py-3 text-white">Add to cart</button><button onClick={() => toggleWishlist(product)} className="rounded-lg border px-5 py-3">Save to wishlist</button></div></div></main>;
}
