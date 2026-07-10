"use client";
import Link from "next/link";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import StarRating from "@/components/StarRating";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const isWishlisted = wishlist.includes(product._id);
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product._id);
  };

  return (
    <Link href={"/product/" + product.slug} className="card group relative overflow-hidden flex flex-col">
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.images && product.images[0] ? product.images[0] : "/images/placeholder.png"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {hasDiscount && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            -{discountPercent}%
          </span>
        )}
        {product.stock === 0 && (
          <span className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-semibold text-sm">
            Out of Stock
          </span>
        )}
        <button
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
          className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform"
        >
          {isWishlisted ? (
            <FaHeart className="text-red-500" size={14} />
          ) : (
            <FaRegHeart className="text-gray-500" size={14} />
          )}
        </button>
      </div>

      <div className="p-3 flex flex-col flex-1">
        {product.category && (
          <p className="text-[11px] text-primary-600 font-medium uppercase tracking-wide mb-1">
            {product.category.name}
          </p>
        )}
        <p className="text-sm font-medium text-gray-800 line-clamp-2 mb-1 flex-1">
          {product.name}
        </p>

        <div className="flex items-center gap-1 mb-2">
          <StarRating rating={product.rating || 0} size={12} />
          <span className="text-[11px] text-gray-400">({product.numReviews || 0})</span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            {hasDiscount ? (
              <div className="flex items-center gap-2">
                <span className="text-primary-700 font-bold text-sm">
                  Rs. {product.discountPrice.toLocaleString()}
                </span>
                <span className="text-gray-400 text-xs line-through">
                  Rs. {product.price.toLocaleString()}
                </span>
              </div>
            ) : (
              <span className="text-primary-700 font-bold text-sm">
                Rs. {product.price.toLocaleString()}
              </span>
            )}
          </div>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            aria-label="Add to cart"
            className="w-8 h-8 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white rounded-full flex items-center justify-center shrink-0"
          >
            <FaShoppingCart size={12} />
          </button>
        </div>
      </div>
    </Link>
  );
}
