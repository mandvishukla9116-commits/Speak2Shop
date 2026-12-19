import { Link } from "react-router-dom";
import VoiceAssistant from "../components/voice/VoiceAssistant";
import ProductCard from "../components/product/ProductCard";

function Home() {
  const products = [
    {
      id: 1,
      name: "Running Shoes",
      price: 1899,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
    },
    {
      id: 2,
      name: "Wireless Headphones",
      price: 2499,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 2999,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
    },
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl font-bold mb-6">Shop With Your Voice</h1>
          <p className="text-xl mb-8">
            Tell Speak2Shop what you need. We&apos;ll help you find it.
          </p>
          <VoiceAssistant />
          <div className="mt-8 flex justify-center gap-4">
            <Link
              to="/products"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold"
            >
              Explore Products
            </Link>
            <Link
              to="/budget-optimizer"
              className="border border-white px-6 py-3 rounded-lg font-semibold"
            >
              Shop Within Budget
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">Smart Shopping</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <Feature
            title="Voice Shopping"
            text="Search products naturally using your voice."
          />
          <Feature
            title="AI Recommendations"
            text="Get recommendations based on your needs."
          />
          <Feature
            title="Compare Products"
            text="Compare products using important features."
          />
          <Feature
            title="Budget Optimizer"
            text="Find product combinations within your budget."
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex justify-between mb-8">
          <h2 className="text-3xl font-bold">Popular Products</h2>
          <Link to="/products" className="text-indigo-600">
            View All
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Feature({ title, text }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="font-bold text-xl mb-3">{title}</h3>
      <p className="text-gray-600">{text}</p>
    </div>
  );
}

export default Home;
