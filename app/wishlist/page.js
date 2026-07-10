"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { FaHeart } from "react-icons/fa";
import ProductCard from "@/components/ProductCard";
import Loading from "@/components/Loading";

export default function WishlistPage() {
  const { data: session, status } = useSession();
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/wishlist")
        .then((res) => res.json())
        .then((data) => {
          setWishlistProducts(data.wishlist || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else if (status === "unauthenticated") {
      setLoading(false);
    }
  }, [status]);

  if (status === "loading" || loading) {
    return <Loading text="Loading your wishlist..." />;
  }

  if (!session) {
    return (
      <div className="container-custom py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
          <FaHeart size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist awaits</h1>
        <p className="text-gray-500 mb-6">Login to save and view your favorite products.</p>
        <Link href="/login?callbackUrl=/wishlist" className="btn-primary inline-block">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">My Wishlist</h1>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <FaHeart size={40} className="mx-auto mb-4 opacity-40" />
          <p>Your wishlist is empty.</p>
          <Link href="/shop" className="text-primary-600 hover:underline text-sm mt-2 inline-block">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {wishlistProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
