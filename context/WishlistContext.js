"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";

const WishlistContext = createContext();

export function WishlistProvider({ children }) {
  const { data: session } = useSession();
  const [wishlist, setWishlist] = useState([]);

  const fetchWishlist = async () => {
    if (!session) return setWishlist([]);
    const res = await fetch("/api/wishlist");
    if (res.ok) {
      const data = await res.json();
      setWishlist(data.wishlist.map((p) => p._id || p));
    }
  };

  useEffect(() => {
    fetchWishlist();
    // eslint-disable-next-line
  }, [session]);

  const toggleWishlist = async (productId) => {
    if (!session) {
      toast.error("Please login to use wishlist");
      return;
    }
    const res = await fetch("/api/wishlist", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
    if (res.ok) {
      const data = await res.json();
      setWishlist(data.wishlist.map((id) => id.toString()));
      toast.success(data.added ? "Added to wishlist" : "Removed from wishlist");
    }
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, fetchWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export const useWishlist = () => useContext(WishlistContext);