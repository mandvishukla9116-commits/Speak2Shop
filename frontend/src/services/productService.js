import api from "./api";

export const sampleProducts = [
  { id: "shoe-1", name: "Everyday Running Shoes", category: "Fashion", price: 1899, rating: 4.5, stock: 24, description: "Lightweight cushioned shoes for walking, running and campus days.", attributes: { colour: "Black", purpose: "Running", comfort: "Breathable mesh" }, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" },
  { id: "audio-1", name: "Wireless Headphones", category: "Electronics", price: 2499, rating: 4.4, stock: 15, description: "Comfortable over-ear headphones with clear sound and long battery life.", attributes: { battery: "30 hours", connectivity: "Bluetooth", purpose: "Study" }, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700" },
  { id: "watch-1", name: "Fitness Smart Watch", category: "Electronics", price: 2999, rating: 4.6, stock: 9, description: "Track activity, sleep and notifications throughout the day.", attributes: { battery: "7 days", waterResistant: "Yes", purpose: "Fitness" }, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700" },
  { id: "bag-1", name: "Campus Backpack", category: "Fashion", price: 1199, rating: 4.3, stock: 31, description: "A practical backpack with a padded laptop compartment.", attributes: { capacity: "22 L", colour: "Navy", purpose: "College" }, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },
  { id: "bottle-1", name: "Insulated Water Bottle", category: "Home", price: 499, rating: 4.7, stock: 42, description: "Reusable insulated bottle for everyday hydration.", attributes: { capacity: "750 ml", material: "Steel", purpose: "Travel" }, image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700" },
  { id: "laptop-1", name: "Study Laptop 14-inch", category: "Electronics", price: 38999, rating: 4.5, stock: 7, description: "A portable laptop for study, coding and everyday productivity.", attributes: { processor: "Core i5", memory: "16 GB RAM", storage: "512 GB SSD", purpose: "Coding" }, image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=700" },
  { id: "phone-1", name: "Nova 5G Smartphone", category: "Electronics", price: 17999, rating: 4.4, stock: 18, description: "A fast 5G smartphone with a vivid display and reliable all-day battery.", attributes: { storage: "128 GB", battery: "5000 mAh", camera: "50 MP", purpose: "Daily use" }, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700" },
  { id: "keyboard-1", name: "Mechanical Wireless Keyboard", category: "Electronics", price: 2199, rating: 4.6, stock: 20, description: "Compact wireless keyboard with tactile keys and multi-device support.", attributes: { connectivity: "Bluetooth", layout: "75%", backlight: "RGB", purpose: "Work and gaming" }, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=700" },
  { id: "chair-1", name: "Ergonomic Office Chair", category: "Furniture", price: 6499, rating: 4.5, stock: 11, description: "Supportive office chair with breathable mesh and adjustable height.", attributes: { material: "Mesh", armrests: "Adjustable", loadCapacity: "120 kg", purpose: "Office" }, image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=700" },
  { id: "shirt-1", name: "Classic Cotton T-Shirt", category: "Fashion", price: 699, rating: 4.3, stock: 56, description: "Soft everyday cotton t-shirt with a comfortable regular fit.", attributes: { material: "100% cotton", fit: "Regular", sizes: "S-XXL", colour: "Navy" }, image: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=700" },
  { id: "coffee-1", name: "Electric Coffee Maker", category: "Home", price: 3499, rating: 4.6, stock: 14, description: "Compact drip coffee maker for fresh coffee in just a few minutes.", attributes: { capacity: "750 ml", power: "800 W", timer: "Yes", purpose: "Kitchen" }, image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700" },
  { id: "lamp-1", name: "Minimal LED Table Lamp", category: "Home", price: 1299, rating: 4.4, stock: 27, description: "Warm-touch LED table lamp with adjustable brightness for desks and bedside tables.", attributes: { light: "Warm LED", brightness: "Adjustable", power: "USB", purpose: "Study" }, image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700" },
];

const readLocal = () => JSON.parse(localStorage.getItem("catalogProducts") || "[]");
const localProducts = () => [...sampleProducts, ...readLocal()];

export const getProducts = async (params = {}) => {
  try {
    const { data } = await api.get("/products", { params });
    const products = data.products || data;
    if (Array.isArray(products) && products.length) return products;
  } catch { /* Use the built-in demo catalog while the API is unavailable. */ }
  let products = localProducts();
  if (params.search) products = products.filter((p) => `${p.name} ${p.category} ${p.description}`.toLowerCase().includes(params.search.toLowerCase()));
  if (params.category && params.category !== "All") products = products.filter((p) => p.category === params.category);
  if (params.maxPrice) products = products.filter((p) => Number(p.price) <= Number(params.maxPrice));
  return products;
};

export const getProductById = async (id) => {
  try { const { data } = await api.get(`/products/${id}`); return data.product || data; }
  catch { return localProducts().find((p) => String(p._id || p.id) === String(id)); }
};

export const saveLocalProduct = (product) => {
  const products = readLocal();
  const next = product.id ? products.map((item) => item.id === product.id ? product : item) : [...products, { ...product, id: crypto.randomUUID() }];
  localStorage.setItem("catalogProducts", JSON.stringify(next));
  return next;
};

export const deleteLocalProduct = (id) => localStorage.setItem("catalogProducts", JSON.stringify(readLocal().filter((p) => p.id !== id)));
