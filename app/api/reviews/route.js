import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) return NextResponse.json({ error: "Please login to review" }, { status: 401 });

    await connectDB();
    const { productId, rating, comment } = await req.json();

    const product = await Product.findById(productId);
    if (!product) return NextResponse.json({ error: "Product not found" }, { status: 404 });

    const alreadyReviewed = product.reviews.find((r) => r.user.toString() === session.user.id);
    if (alreadyReviewed) {
      return NextResponse.json({ error: "You already reviewed this product" }, { status: 400 });
    }

    product.reviews.push({
      user: session.user.id,
      name: session.user.name,
      rating: Number(rating),
      comment,
    });

    product.numReviews = product.reviews.length;
    product.rating =
      product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length;

    await product.save();

    return NextResponse.json({ message: "Review added", product }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}