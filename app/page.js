import Link from "next/link";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import Category from "@/models/Category";
import ProductCard from "@/components/ProductCard";
import { CATEGORIES, WHATSAPP_NUMBER } from "@/lib/constants";
import { FaShippingFast, FaShieldAlt, FaHeadset, FaArrowRight } from "react-icons/fa";

async function getHomeData() {
  await connectDB();
  const [featuredProducts, categories, latestProducts] = await Promise.all([
    Product.find({ featured: true }).populate("category", "name slug").limit(8).lean(),
    Category.find().limit(8).lean(),
    Product.find().sort({ createdAt: -1 }).populate("category", "name slug").limit(8).lean(),
  ]);
  return {
    featuredProducts: JSON.parse(JSON.stringify(featuredProducts)),
    categories: JSON.parse(JSON.stringify(categories)),
    latestProducts: JSON.parse(JSON.stringify(latestProducts)),
  };
}

export default async function HomePage() {
  const { featuredProducts, categories, latestProducts } = await getHomeData();
  const displayCategories = categories.length > 0 ? categories : CATEGORIES;

  return (
    <div>
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white">
        <div className="container-custom py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-medium mb-4">
              Sheikhupura's #1 LED Lights Store
            </span>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              Light Up Your World with <span className="text-primary-200">Sigma LED Lights</span>
            </h1>
            <p className="text-primary-100 mb-8 text-base md:text-lg max-w-lg">
              Premium LED lights, bulbs, panels, switches, wiring, fans and more, quality electronics delivered across Pakistan with Cash on Delivery.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/shop" className="bg-white text-primary-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors inline-flex items-center gap-2">
                Shop Now <FaArrowRight size={14} />
              </Link>
              <a href={"https://wa.me/" + WHATSAPP_NUMBER} target="_blank" rel="noreferrer" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white hover:text-primary-700 transition-colors">
                Order on WhatsApp
              </a>
            </div>
          </div>
          <div className="hidden md:flex justify-center">
            <div className="w-full max-w-md aspect-square bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20">
              <span className="text-primary-100 text-lg">Product Banner Image</span>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100 bg-white">
        <div className="container-custom py-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaShippingFast size={20} />
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">All Pakistan Delivery</p>
              <p className="text-xs text-gray-500">1-2 days local, 3-5 days nationwide</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaShieldAlt size={20} />
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">Quality Guaranteed</p>
              <p className="text-xs text-gray-500">Genuine products, tested and verified</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaHeadset size={20} />
            </div>
            <div>
              <p className="font-semibold text-gray-800 text-sm">24/7 Support</p>
              <p className="text-xs text-gray-500">WhatsApp and call support available</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-custom py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">Shop by Category</h2>
          <Link href="/categories" className="text-primary-600 text-sm font-medium hover:underline">
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {displayCategories.slice(0, 8).map((cat) => (
            <Link key={cat.slug} href={"/categories/" + cat.slug} className="card p-5 flex flex-col items-center text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
              <div className="w-14 h-14 rounded-full bg-primary-50 flex items-center justify-center mb-3">
                <span className="text-primary-600 font-bold text-lg">
                  {cat.name.charAt(0)}
                </span>
              </div>
              <p className="font-medium text-sm text-gray-700">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {featuredProducts.length > 0 && (
        <section className="bg-white py-12">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-6">
              <h2 className="section-title">Featured Products</h2>
              <Link href="/shop?featured=true" className="text-primary-600 text-sm font-medium hover:underline">
                View All
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-custom py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="section-title">New Arrivals</h2>
          <Link href="/shop" className="text-primary-600 text-sm font-medium hover:underline">
            View All
          </Link>
        </div>
        {latestProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {latestProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            <p>No products yet. Add products from the Admin Panel to see them here.</p>
          </div>
        )}
      </section>

      <section className="bg-primary-700 text-white">
        <div className="container-custom py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold mb-1">Need help choosing the right LED lights?</h3>
            <p className="text-primary-100 text-sm">Chat with us on WhatsApp for instant assistance.</p>
          </div>
          <a href={"https://wa.me/" + WHATSAPP_NUMBER} target="_blank" rel="noreferrer" className="bg-white text-primary-700 font-semibold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors whitespace-nowrap">
            Chat With Us
          </a>
        </div>
      </section>
    </div>
  );
}
