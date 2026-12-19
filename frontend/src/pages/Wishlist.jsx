import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import ProductCard from "../components/product/ProductCard";
export default function Wishlist() { const { wishlist } = useContext(WishlistContext); return <main className="max-w-7xl mx-auto p-5 py-10"><h1 className="text-3xl font-bold mb-6">Your wishlist</h1>{wishlist.length ? <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{wishlist.map((p) => <ProductCard key={p._id || p.id} product={p}/>)}</div> : <p className="bg-white rounded-xl p-8 text-gray-600">Products you save will appear here.</p>}</main>; }
