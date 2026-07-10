import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
import Product from "@/models/Product";
import ProductCard from "@/components/ProductCard";
import { notFound } from "next/navigation";

async function getCategoryData(slug) {
  await connectDB();
  const category = await Category.findOne({ slug }).lean();
  if (!category) return null;

  const products = await Product.find({ category: category._id })
    .populate("category", "name slug")
    .sort({ createdAt: -1 })
    .lean();

  return {
    category: JSON.parse(JSON.stringify(category)),
    products: JSON.parse(JSON.stringify(products)),
  };
}

export async function generateMetadata({ params }) {
  const data = await getCategoryData(params.slug);
  if (!data) return { title: "Category Not Found" };
  return {
    title: data.category.name,
    description: "Shop " + data.category.name + " at Sigma LED Lights - quality electronics with nationwide delivery across Pakistan.",
  };
}

export default async function CategoryDetailPage({ params }) {
  const data = await getCategoryData(params.slug);
  if (!data) return notFound();

  const { category, products } = data;

  return (
    <div className="container-custom py-10">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">{category.name}</h1>
        {category.description && (
          <p className="text-gray-500 mt-2 max-w-2xl">{category.description}</p>
        )}
        <p className="text-sm text-gray-400 mt-1">{products.length} products</p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p>No products in this category yet. Check back soon!</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
