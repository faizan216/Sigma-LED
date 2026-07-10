"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import Loading from "@/components/Loading";
import { FaPlus, FaEdit, FaTrash, FaSearch } from "react-icons/fa";

export default function AdminProductsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin/products");
    } else if (status === "authenticated" && session.user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  const fetchProducts = async () => {
    setLoading(true);
    const res = await fetch("/api/products?limit=100" + (search ? "&search=" + encodeURIComponent(search) : ""));
    const data = await res.json();
    setProducts(data.products || []);
    setLoading(false);
  };

  useEffect(() => {
    if (status === "authenticated" && session.user.role === "admin") {
      fetchProducts();
    }
    // eslint-disable-next-line
  }, [status, session]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProducts();
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    setDeletingId(id);
    try {
      const res = await fetch("/api/products/" + id, { method: "DELETE" });
      if (res.ok) {
        toast.success("Product deleted");
        setProducts((prev) => prev.filter((p) => p._id !== id));
      } else {
        toast.error("Failed to delete product");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setDeletingId(null);
    }
  };

  if (status === "loading" || (loading && products.length === 0)) {
    return <Loading text="Loading products..." />;
  }

  if (!session || session.user.role !== "admin") return null;

  return (
    <div className="container-custom py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Manage Products</h1>
        <Link href="/admin/products/new" className="btn-primary flex items-center gap-2">
          <FaPlus size={12} /> Add Product
        </Link>
      </div>

      <form onSubmit={handleSearch} className="flex gap-3 mb-6 max-w-md">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="input-field text-sm"
        />
        <button type="submit" className="btn-outline px-4">
          <FaSearch size={14} />
        </button>
      </form>

      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-gray-500">
              <th className="p-4 font-medium">Product</th>
              <th className="p-4 font-medium">Category</th>
              <th className="p-4 font-medium">Price</th>
              <th className="p-4 font-medium">Stock</th>
              <th className="p-4 font-medium">Featured</th>
              <th className="p-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-400">
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product._id} className="border-b border-gray-50 last:border-0">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={(product.images && product.images[0]) || "/images/placeholder.png"}
                        alt={product.name}
                        className="w-10 h-10 rounded object-cover bg-gray-50"
                      />
                      <span className="font-medium text-gray-800 line-clamp-1 max-w-[200px]">
                        {product.name}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 text-gray-500">
                    {product.category?.name || "—"}
                  </td>
                  <td className="p-4">
                    {product.discountPrice > 0 ? (
                      <div>
                        <span className="text-primary-700 font-medium">
                          Rs. {product.discountPrice.toLocaleString()}
                        </span>
                        <span className="text-gray-400 line-through text-xs ml-1">
                          Rs. {product.price.toLocaleString()}
                        </span>
                      </div>
                    ) : (
                      <span className="text-gray-800 font-medium">
                        Rs. {product.price.toLocaleString()}
                      </span>
                    )}
                  </td>
                  <td className="p-4">
                    <span className={product.stock <= 5 ? "text-red-500 font-medium" : "text-gray-600"}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="p-4">
                    {product.featured ? (
                      <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">Yes</span>
                    ) : (
                      <span className="text-xs text-gray-400">No</span>
                    )}
                  </td>
                  <td className="p-4">
                    <div className="flex items-center justify-end gap-3">
                      <Link
                        href={"/admin/products/" + product._id + "/edit"}
                        className="text-gray-500 hover:text-primary-600"
                        aria-label="Edit product"
                      >
                        <FaEdit size={16} />
                      </Link>
                      <button
                        onClick={() => handleDelete(product._id)}
                        disabled={deletingId === product._id}
                        className="text-gray-500 hover:text-red-500"
                        aria-label="Delete product"
                      >
                        <FaTrash size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
