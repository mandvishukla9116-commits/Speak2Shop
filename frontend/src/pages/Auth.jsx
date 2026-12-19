import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

async function hashPassword(password, salt) {
  const input = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export default function Auth({ register = false }) {
  const { login } = useContext(AuthContext); const navigate = useNavigate(); const [error, setError] = useState("");
  const submit = async (e) => { e.preventDefault(); const data = new FormData(e.currentTarget); const email = data.get("email").trim().toLowerCase(); const password = data.get("password"); const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");
    if (register) { if (accounts.some((a) => a.email === email)) return setError("An account with this email already exists."); const salt = crypto.randomUUID(); const account = { name: data.get("name"), email, salt, passwordHash: await hashPassword(password, salt), role: "customer" }; localStorage.setItem("accounts", JSON.stringify([...accounts, account])); login({ name: account.name, email, role: account.role }, "demo-session"); }
    else { const stored = accounts.find((a) => a.email === email); const valid = stored && stored.passwordHash === await hashPassword(password, stored.salt); const account = valid ? stored : (email === "admin@speak2shop.local" && password === "admin1234" ? { name: "Demo Admin", email, role: "admin" } : null); if (!account) return setError("Email or password is incorrect. Demo admin: admin@speak2shop.local / admin1234"); login({ name: account.name, email, role: account.role }, "demo-session"); }
    navigate("/profile"); };
  return <main className="max-w-md mx-auto p-5 py-12"><form onSubmit={submit} className="bg-white border rounded-2xl p-7 space-y-4"><h1 className="text-3xl font-bold">{register ? "Create account" : "Welcome back"}</h1><p className="text-sm text-amber-800 bg-amber-50 p-3 rounded">Demo frontend accounts are stored in this browser only. Connect a secure backend before deployment.</p>{register && <label className="block">Name<input required name="name" className="block w-full border rounded-lg p-3 mt-1"/></label>}<label className="block">Email<input required type="email" name="email" className="block w-full border rounded-lg p-3 mt-1"/></label><label className="block">Password<input required minLength="6" type="password" name="password" className="block w-full border rounded-lg p-3 mt-1"/></label>{error && <p role="alert" className="text-rose-700">{error}</p>}<button className="w-full rounded-lg bg-indigo-600 p-3 text-white">{register ? "Register" : "Sign in"}</button><p className="text-sm">{register ? "Already registered?" : "New here?"} <Link className="text-indigo-700" to={register ? "/login" : "/register"}>{register ? "Sign in" : "Create an account"}</Link></p></form></main>;
}
