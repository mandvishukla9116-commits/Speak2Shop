import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { ShoppingCart, Heart, User, Search, Mic, GitCompareArrows, Store } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { cart } = useCart();
  const { user } = useContext(AuthContext);
  const submit = (event) => { event.preventDefault(); navigate(`/products?search=${encodeURIComponent(query)}`); };
  return <nav className="bg-white border-b sticky top-0 z-50"><div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4 justify-between">
    <Link to="/" className="text-2xl font-bold text-indigo-600">Speak2Shop</Link>
    <form onSubmit={submit} className="flex flex-1 max-w-xl min-w-[220px] border rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-indigo-500">
      <Search size={20} aria-hidden="true"/><input aria-label="Search products" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search products..." className="flex-1 px-3 outline-none"/>
      <button type="submit" className="text-indigo-700 px-2" aria-label="Search"><Search size={18}/></button>
      <button type="button" onClick={() => navigate(`/products?search=${encodeURIComponent(query)}&voice=1`)} className="text-indigo-700 px-2" aria-label="Search by voice"><Mic size={18}/></button>
    </form>
    <div className="flex items-center gap-4 text-sm">
      <Link to="/wishlist" aria-label="Wishlist"><Heart/></Link><Link to="/compare" aria-label="Compare products"><GitCompareArrows/></Link>
      <Link to="/cart" aria-label={`Cart, ${cart.length} items`} className="relative"><ShoppingCart/><span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs rounded-full px-1">{cart.reduce((n, item) => n + item.quantity, 0)}</span></Link>
      <Link to={user ? "/profile" : "/login"} aria-label={user ? "Profile" : "Sign in"}><User/></Link>
      {user?.role === "admin" && <Link to="/admin" aria-label="Admin dashboard"><Store/></Link>}
    </div>
  </div><div className="max-w-7xl mx-auto px-4 pb-3 flex flex-wrap gap-6 text-sm font-medium">
    <NavLink to="/" end className={({ isActive }) => isActive ? "text-indigo-700 border-b-2 border-indigo-600 pb-1" : "text-gray-600 hover:text-indigo-700 pb-1"}>Home</NavLink>
    <NavLink to="/products" className={({ isActive }) => isActive ? "text-indigo-700 border-b-2 border-indigo-600 pb-1" : "text-gray-600 hover:text-indigo-700 pb-1"}>Shop</NavLink>
    <NavLink to="/budget-optimizer" className={({ isActive }) => isActive ? "text-indigo-700 border-b-2 border-indigo-600 pb-1" : "text-gray-600 hover:text-indigo-700 pb-1"}>Budget Optimizer</NavLink>
    <NavLink to="/orders" className={({ isActive }) => isActive ? "text-indigo-700 border-b-2 border-indigo-600 pb-1" : "text-gray-600 hover:text-indigo-700 pb-1"}>Orders</NavLink>
  </div></nav>;
}
