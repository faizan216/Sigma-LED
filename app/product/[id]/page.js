import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { notFound } from "next/navigation";
import ProductDetailsClient from "@/components/ProductDetailsClient";

async function getProduct(id) {
  await connectDB();
  const product = await Product.findOne({ slug: id })
    .populate("category", "name slug")
    .populate("reviews.user", "name")
    .lean();
  if (!product) return null;
  return JSON.parse(JSON.stringify(product));
}

async function getRelatedProducts(categoryId, excludeId) {
  await connectDB();
  const products = await Product.find({ category: categoryId, _id: { $ne: excludeId } })
    .populate("category", "name slug")
    .limit(4)
    .lean();
  return JSON.parse(JSON.stringify(products));
}

export async function generateMetadata({ params }) {
  const product = await getProduct(params.id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description.slice(0, 155),
    openGraph: {
      title: product.name,
      description: product.description.slice(0, 155),
      images: product.images && product.images[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductDetailsPage({ params }) {
  const product = await getProduct(params.id);
  if (!product) return notFound();

  const relatedProducts = await getRelatedProducts(product.category._id, product._id);

  return <ProductDetailsClient product={product} relatedProducts={relatedProducts} />;
}
