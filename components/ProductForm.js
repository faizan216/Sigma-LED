"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaPlus, FaTrash } from "react-icons/fa";

export default function ProductForm({ initialData, productId }) {
  const router = useRouter();
  const isEdit = Boolean(productId);

  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: initialData?.name || "",
    description: initialData?.description || "",
    price: initialData?.price || "",
    discountPrice: initialData?.discountPrice || "",
    category: initialData?.category?._id || initialData?.category || "",
    brand: initialData?.brand || "Sigma",
    stock: initialData?.stock || "",
    watts: initialData?.watts || "",
    featured: initialData?.featured || false,
    images: initialData?.images && initialData.images.length > 0 ? initialData.images : [""],
  });

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data.categories || []));
  }, []);

  const handleImageChange = (idx, value) => {
    const newImages = [...form.images];
    newImages[idx] = value;
    setForm({ ...form, images: newImages });
  };

  const addImageField = () => {
    setForm({ ...form, images: [...form.images, ""] });
  };

  const removeImageField = (idx) => {
    setForm({ ...form, images: form.images.filter((_, i) => i !== idx) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.category) {
      toast.error("Please select a category");
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : 0,
      stock: Number(form.stock),
      images: form.images.filter((img) => img.trim() !== ""),
    };

    try {
      const url = isEdit ? "/api/products/" + productId : "/api/products";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || "Failed to save product");
      } else {
        toast.success(isEdit ? "Product updated!" : "Product created!");
        router.push("/admin/products");
        router.refresh();
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 space-y-5 max-w-3xl">
      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Product Name</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="input-field"
          placeholder="e.g. 12W LED Bulb Cool Daylight"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Description</label>
        <textarea
          required
          rows={4}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="input-field resize-none"
          placeholder="Describe the product features, specifications, etc."
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Price (Rs.)</label>
          <input
            type="number"
            required
            min="0"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Discount Price (optional)</label>
          <input
            type="number"
            min="0"
            value={form.discountPrice}
            onChange={(e) => setForm({ ...form, discountPrice: e.target.value })}
            className="input-field"
            placeholder="Leave empty if no discount"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Category</label>
          <select
            required
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="input-field"
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat._id}>{cat.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Brand</label>
          <input
            type="text"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            className="input-field"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Stock Quantity</label>
          <input
            type="number"
            required
            min="0"
            value={form.stock}
            onChange={(e) => setForm({ ...form, stock: e.target.value })}
            className="input-field"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-2">Wattage (optional)</label>
          <input
            type="text"
            value={form.watts}
            onChange={(e) => setForm({ ...form, watts: e.target.value })}
            className="input-field"
            placeholder="e.g. 12W, 18W"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-gray-700 block mb-2">Product Images (URLs)</label>
        <div className="space-y-2">
          {form.images.map((img, idx) => (
            <div key={idx} className="flex gap-2">
              <input
                type="url"
                value={img}
                onChange={(e) => handleImageChange(idx, e.target.value)}
                className="input-field text-sm"
                placeholder="https://example.com/image.jpg"
              />
              {form.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImageField(idx)}
                  className="text-gray-400 hover:text-red-500 px-2"
                >
                  <FaTrash size={14} />
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addImageField}
          className="text-primary-600 text-sm font-medium flex items-center gap-1 mt-2 hover:underline"
        >
          <FaPlus size={10} /> Add another image
        </button>
        <p className="text-xs text-gray-400 mt-2">
          Tip: use free image hosting like imgbb.com or your own Cloudinary account, then paste the direct image URL here.
        </p>
      </div>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={form.featured}
          onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          className="accent-primary-600 w-4 h-4"
        />
        <span className="text-sm font-medium text-gray-700">Mark as Featured Product</span>
      </label>

      <button type="submit" disabled={saving} className="btn-primary w-full sm:w-auto px-8">
        {saving ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
      </button>
    </form>
  );
}
