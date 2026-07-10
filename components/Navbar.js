"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  FaSearch,
  FaShoppingCart,
  FaHeart,
  FaUser,
  FaBars,
  FaTimes,
  FaLightbulb,
} from "react-icons/fa";
import { useCart } from "@/context/CartContext";
import { SITE_NAME } from "@/lib/constants";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { data: session } = useSession();
  const { totalItems } = useCart();
  const router = useRouter();
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const delay = setTimeout(async () => {
      if (search.trim().length > 1) {
        const res = await fetch(`/api/products?search=${encodeURIComponent(search)}&limit=5`);
        if (res.ok) {
          const data = await res.json();
          setSuggestions(data.products);
          setShowSuggestions(true);
        }
      } else {
        setSuggestions([]);
      }
    }, 300);
    return () => clearTimeout(delay);
  }, [search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/shop?search=${encodeURIComponent(search)}`);
      setShowSuggestions(false);
      setMenuOpen(false);
    }
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop" },
    { href: "/categories", label: "Categories" },
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/track-order", label: "Track Order" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      {/* Top bar */}
      <div className="bg-primary-700 text-white text-xs sm:text-sm">
        <div className="container-custom flex justify-between items-center py-1.5">
          <span className="hidden sm:block">Alamgir Road, Sheikhupura, Pakistan</span>
          <span className="mx-auto sm:mx-0">Free delivery on orders above Rs. 5,000</span>
          <a href="tel:+923029282372" className="hidden sm:block hover:underline">
            +92 302 9282372
          </a>
        </div>
      </div>

      <div className="container-custom flex items-center justify-between py-3 gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 rounded-lg bg-primary-600 flex items-center justify-center text-white text-xl">
            <FaLightbulb />
          </div>
          <div>
            <p className="font-bold text-lg leading-tight text-gray-800">
              Sigma <span className="text-primary-600">LED Lights</span>
            </p>
            <p className="text-[10px] text-gray-400 -mt-1">Light up your world</p>
          </div>
        </Link>

        {/* Search bar - desktop */}
        <div ref={searchRef} className="hidden md:block relative flex-1 max-w-xl">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => search && setShowSuggestions(true)}
              placeholder="Search for LED lights, bulbs, panels..."
              className="w-full pl-4 pr-10 py-2.5 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 bg-gray-50"
            />
            <button
              type="submit"
              className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary-600 text-white p-2 rounded-full hover:bg-primary-700"
            >
              <FaSearch size={14} />
            </button>
          </form>
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-100 overflow-hidden z-50">
              {suggestions.map((p) => (
                <Link
                  key={p._id}
                  href={`/product/${p.slug}`}
                  onClick={() => setShowSuggestions(false)}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 border-b last:border-0"
                >
                  <img
                    src={p.images?.[0] || "/images/placeholder.png"}
                    alt={p.name}
                    className="w-10 h-10 object-cover rounded"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{p.name}</p>
                    <p className="text-xs text-primary-600 font-semibold">
                      Rs. {(p.discountPrice || p.price).toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4 sm:gap-5">
          <Link href="/wishlist" className="relative text-gray-600 hover:text-primary-600">
            <FaHeart size={20} />
          </Link>
          <Link href="/cart" className="relative text-gray-600 hover:text-primary-600">
            <FaShoppingCart size={20} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="relative group hidden sm:block">
            <button className="text-gray-600 hover:text-primary-600">
              <FaUser size={20} />
            </button>
            <div className="absolute right-0 top-full pt-2 hidden group-hover:block">
              <div className="bg-white shadow-lg rounded-lg border border-gray-100 w-44 py-2">
                {session ? (
                  <>
                    <Link href="/dashboard" className="block px-4 py-2 text-sm hover:bg-gray-50">
                      Dashboard
                    </Link>
                    {session.user.role === "admin" && (
                      <Link href="/admin" className="block px-4 py-2 text-sm hover:bg-gray-50">
                        Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={() => signOut()}
                      className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-red-500"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block px-4 py-2 text-sm hover:bg-gray-50">
                      Login
                    </Link>
                    <Link href="/signup" className="block px-4 py-2 text-sm hover:bg-gray-50">
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>

          <button className="md:hidden text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pb-3">
        <form onSubmit={handleSearchSubmit} className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-full bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
          <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 bg-primary-600 text-white p-2 rounded-full">
            <FaSearch size={12} />
          </button>
        </form>
      </div>

      {/* Nav links */}
      <nav className="hidden md:block border-t border-gray-100 bg-gray-50">
        <div className="container-custom flex gap-6 py-2.5 text-sm font-medium text-gray-600">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-primary-600 transition-colors">
              {l.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-3 space-y-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block py-2 text-gray-700 border-b border-gray-50"
            >
              {l.label}
            </Link>
          ))}
          {session ? (
            <>
              <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700">
                Dashboard
              </Link>
              {session.user.role === "admin" && (
                <Link href="/admin" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700">
                  Admin Panel
                </Link>
              )}
              <button onClick={() => signOut()} className="block py-2 text-red-500">
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="btn-outline flex-1 text-center">
                Login
              </Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)} className="btn-primary flex-1 text-center">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}