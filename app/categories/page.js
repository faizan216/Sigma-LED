import Link from "next/link";
import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";

async function getCategories() {
  await connectDB();
  const categories = await Category.find().sort({ name: 1 }).lean();

  const withCounts = await Promise.all(
    categories.map(async (cat) => {
      const count = await Product.countDocuments({ category: cat._id });
      return { ...cat, productCount: count };
    })
  );

  return JSON.parse(JSON.stringify(withCounts));
}

export const metadata = {
  title: "All Categories",
  description: "Browse all product categories at Sigma LED Lights - LED lights, bulbs, panels, switches, wiring, fans and accessories.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="container-custom py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Shop by Category</h1>
        <p className="text-gray-500">Explore our full range of electronics and LED lighting solutions</p>
      </div>

      {categories.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p>No categories yet. Add categories from the Admin Panel.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat._id}
              href={"/categories/" + cat.slug}
              className="card p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-primary-50 flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                <span className="text-primary-600 group-hover:text-white font-bold text-xl transition-colors">
                  {cat.name.charAt(0)}
                </span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-1">{cat.name}</h3>
              <p className="text-xs text-gray-400">{cat.productCount} products</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
