import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { AuthContext } from "../context/AuthContext";

export default function Profile() {
  const { user, logout, savePreferences } = useContext(AuthContext);
  const navigate = useNavigate();
  const [saved, setSaved] = useState(false);
  const [preferences, setPreferences] = useState(() => JSON.parse(localStorage.getItem("preferences") || "{}"));

  if (!user) {
    return (
      <main className="max-w-3xl mx-auto p-10">
        <h1 className="text-2xl font-bold">Sign in to view your profile</h1>
        <Link to="/login" className="text-indigo-700">Sign in</Link>
      </main>
    );
  }

  const save = async (e) => {
    e.preventDefault();
    try {
      await savePreferences(preferences);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch {
      localStorage.setItem("preferences", JSON.stringify(preferences));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-5 py-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Your profile</h1>
        <button onClick={() => { logout(); navigate("/"); }} className="text-rose-700">Sign out</button>
      </div>
      <p className="mt-3 text-gray-600">{user.name} · {user.email} · {user.role}</p>
      <div className="flex gap-4 mt-4">
        <Link className="text-indigo-700" to="/orders">Order history</Link>
        <Link className="text-indigo-700" to="/wishlist">Wishlist</Link>
      </div>

      <form onSubmit={save} className="mt-8 bg-white border rounded-xl p-6 space-y-4">
        <h2 className="text-xl font-bold">Shopping preferences</h2>
        <label className="block">
          Preferred brands
          <input
            value={preferences.brands || ""}
            onChange={(e) => setPreferences({ ...preferences, brands: e.target.value })}
            className="block w-full border rounded-lg p-3 mt-1"
            placeholder="Comma-separated"
          />
        </label>
        <label className="block">
          Typical budget (₹)
          <input
            type="number"
            value={preferences.budget || ""}
            onChange={(e) => setPreferences({ ...preferences, budget: e.target.value })}
            className="block w-full border rounded-lg p-3 mt-1"
          />
        </label>
        <label className="block">
          Sizes / other preferences
          <input
            value={preferences.other || ""}
            onChange={(e) => setPreferences({ ...preferences, other: e.target.value })}
            className="block w-full border rounded-lg p-3 mt-1"
          />
        </label>
        <button className="rounded-lg bg-indigo-600 text-white px-5 py-3">Save preferences</button>
        {saved && <span role="status" className="ml-3 text-green-700">Saved on this device.</span>}
      </form>
    </main>
  );
}

