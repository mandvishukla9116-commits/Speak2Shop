import { Link } from "react-router-dom";
import { useContext } from "react";
import { Heart, ShoppingCart, Star, GitCompareArrows } from "lucide-react";
import { useCart } from "../../hooks/useCart";
import { WishlistContext } from "../../context/WishlistContext";
import { CompareContext } from "../../context/CompareContext";

function ProductCard({ product, recommendationReason, recommendationScore }) {

  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const { compareList, addToCompare, removeFromCompare } = useContext(CompareContext);
  const id = product._id || product.id;
  const wished = wishlist.some((item) => (item._id || item.id) === id);
  const comparing = compareList.some((item) => (item._id || item.id) === id);

  return (
    <div className="bg-white rounded-xl border
      overflow-hidden hover:shadow-lg transition">

      <div className="relative">

        <img
          src={product.image || "https://placehold.co/600x400?text=Product"}
          alt={product.name}
          className="w-full h-60 object-cover"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "https://placehold.co/600x400?text=Product";
          }}
        />

        <button
          type="button"
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          onClick={() => toggleWishlist(product)}
          className="absolute top-3 right-3
          bg-white p-2 rounded-full shadow"
        >
          <Heart size={18} fill={wished ? "currentColor" : "none"} className={wished ? "text-rose-600" : ""} />
        </button>

      </div>


      <div className="p-5">

        {recommendationReason && <p className="text-xs text-indigo-700 mb-2" title={`Match score ${recommendationScore}%`}>Recommended · {recommendationReason}</p>}

        <Link to={`/products/${id}`}>

          <h3 className="font-semibold text-lg">
            {product.name}
          </h3>

        </Link>


        <div className="flex items-center gap-1 mt-2">

          <Star
            size={16}
            className="fill-yellow-400 text-yellow-400"
          />

          <span>
            {product.rating}
          </span>

        </div>


        <div className="flex justify-between
          items-center mt-4">

          <span className="text-xl font-bold">
            ₹{product.price}
          </span>

          <div className="flex gap-2">
          <button type="button" aria-label={comparing ? "Remove from comparison" : "Add to comparison"} onClick={() => comparing ? removeFromCompare(id) : addToCompare(product)} className="border p-3 rounded-lg text-gray-600" title="Compare product">
            <GitCompareArrows size={18} />
          </button>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="bg-indigo-600 text-white
            p-3 rounded-lg"
          >
            <ShoppingCart size={18} />
          </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default ProductCard;
