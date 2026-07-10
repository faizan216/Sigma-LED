"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import Loading from "@/components/Loading";
import ProductForm from "@/components/ProductForm";

export default function EditProductPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin/products");
    } else if (status === "authenticated" && session.user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated" && session.user.role === "admin") {
      fetch("/api/products/" + params.id)
        .then((res) => res.json())
        .then((data) => {
          setProduct(data.product || null);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [status, session, params.id]);

  if (status === "loading" || loading) return <Loading text="Loading product..." />;
  if (!session || session.user.role !== "admin") return null;
  if (!product) {
    return (
      <div className="container-custom py-20 text-center text-gray-400">
        <p>Product not found.</p>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">Edit Product</h1>
      <ProductForm initialData={product} productId={product._id} />
    </div>
  );
}
