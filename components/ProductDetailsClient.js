"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { FaHeart, FaRegHeart, FaWhatsapp, FaShoppingCart, FaMinus, FaPlus, FaCheck } from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import StarRating from "@/components/StarRating";
import ProductCard from "@/components/ProductCard";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export default function ProductDetailsClient({ product, relatedProducts }) {
  const { data: session } = useSession();
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();

  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [reviews, setReviews] = useState(product.reviews || []);

  const isWishlisted = wishlist.includes(product._id);
  const hasDiscount = product.discountPrice > 0 && product.discountPrice < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;
  const finalPrice = hasDiscount ? product.discountPrice : product.price;

  const handleAddToCart = () => {
    addToCart(product, qty);
  };

  const handleWhatsAppOrder = () => {
    const message =
      "Hi! I want to order:\n\n" +
      "*" + product.name + "*\n" +
      "Quantity: " + qty + "\n" +
      "Price: Rs. " + (finalPrice * qty).toLocaleString() + "\n\n" +
      "Product link: " + window.location.href;
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank");
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!session) {
      toast.error("Please login to leave a review");
      return;
    }
    if (!reviewComment.trim()) {
      toast.error("Please write a comment");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product._id,
          rating: reviewRating,
          comment: reviewComment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to submit review");
      } else {
        toast.success("Review submitted!");
        setReviews((prev) => [
          ...prev,
          { rating: reviewRating, comment: reviewComment, name: session.user.name, createdAt: new Date() },
        ]);
        setReviewComment("");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-custom py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-14">
        {/* Image Gallery */}
        <div>
          <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden mb-3 card">
            <img
              src={(product.images && product.images[activeImage]) || "/images/placeholder.png"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={
                    "w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 " +
                    (activeImage === idx ? "border-primary-600" : "border-gray-200")
                  }
                >
                  <img src={img} alt={product.name + " " + (idx + 1)} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          {product.category && (
            <p className="text-xs text-primary-600 font-medium uppercase tracking-wide mb-2">
              {product.category.name}
            </p>
          )}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>

          <div className="flex items-center gap-2 mb-4">
            <StarRating rating={product.rating || 0} size={16} />
            <span className="text-sm text-gray-500">
              {product.rating ? product.rating.toFixed(1) : "0.0"} ({product.numReviews || 0} reviews)
            </span>
          </div>

          <div className="flex items-center gap-3 mb-5">
            <span className="text-3xl font-bold text-primary-700">
              Rs. {finalPrice.toLocaleString()}
            </span>
            {hasDiscount && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  Rs. {product.price.toLocaleString()}
                </span>
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-2 py-1 rounded">
                  Save {discountPercent}%
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-gray-600 mb-6">
            <p><span className="font-medium text-gray-800">Brand:</span> {product.brand}</p>
            {product.watts && <p><span className="font-medium text-gray-800">Wattage:</span> {product.watts}</p>}
            <p>
              <span className="font-medium text-gray-800">Availability:</span>{" "}
              {product.stock > 0 ? (
                <span className="text-primary-600">In Stock ({product.stock} available)</span>
              ) : (
                <span className="text-red-500">Out of Stock</span>
              )}
            </p>
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-medium text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-lg">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="p-2.5 hover:bg-gray-50 text-gray-600"
                >
                  <FaMinus size={10} />
                </button>
                <span className="px-4 text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="p-2.5 hover:bg-gray-50 text-gray-600"
                >
                  <FaPlus size={10} />
                </button>
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              <FaShoppingCart size={14} /> Add to Cart
            </button>
            <button
              onClick={handleWhatsAppOrder}
              className="bg-green-500 hover:bg-green-600 text-white font-medium px-5 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
            >
              <FaWhatsapp size={16} /> Order on WhatsApp
            </button>
            <button
              onClick={() => toggleWishlist(product._id)}
              className="btn-outline flex items-center gap-2"
            >
              {isWishlisted ? <FaHeart className="text-red-500" size={14} /> : <FaRegHeart size={14} />}
              Wishlist
            </button>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="border-t border-gray-100 pt-10 mb-14">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Customer Reviews ({reviews.length})</h2>

        <div className="grid md:grid-cols-2 gap-10">
          <div className="space-y-5">
            {reviews.length === 0 ? (
              <p className="text-gray-400 text-sm">No reviews yet. Be the first to review this product!</p>
            ) : (
              reviews.map((r, idx) => (
                <div key={idx} className="card p-4">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-gray-800 text-sm">{r.name}</p>
                    <StarRating rating={r.rating} size={12} />
                  </div>
                  <p className="text-sm text-gray-600">{r.comment}</p>
                </div>
              ))
            )}
          </div>

          <div>
            <h3 className="font-semibold text-gray-800 mb-3">Write a Review</h3>
            {!session ? (
              <p className="text-sm text-gray-500">
                Please login to your account to leave a review.
              </p>
            ) : (
              <form onSubmit={handleSubmitReview} className="card p-5 space-y-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Your Rating</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        className={star <= reviewRating ? "text-yellow-400" : "text-gray-300"}
                      >
                        <FaCheck className="hidden" />
                        <svg width="22" height="22" viewBox="0 0 20 20" fill="currentColor">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Comment</label>
                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    rows={4}
                    placeholder="Share your experience with this product..."
                    className="input-field text-sm resize-none"
                  />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary w-full">
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-gray-100 pt-10">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
