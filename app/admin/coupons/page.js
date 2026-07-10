"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Loading from "@/components/Loading";
import { FaPlus, FaTrash, FaTag } from "react-icons/fa";

export default function AdminCouponsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState({
    code: "",
    discountType: "percentage",
    discountValue: "",
    minOrderAmount: "",
    usageLimit: "",
    expiresAt: "",
  });

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin/coupons");
    } else if (status === "authenticated" && session.user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  const fetchCoupons = async () => {
    const res = await fetch("/api/coupons");
    const data = await res.json();
    setCoupons(data.coupons || []);
    setLoading(false);
  };

  useEffect(() => {
    if (status === "authenticated" && session.user.role === "admin") {
      fetchCoupons();
    }
    // eslint-disable-next-line
  }, [status, session]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: form.code,
          discountType: form.discountType,
          discountValue: Number(form.discountValue),
          minOrderAmount: form.minOrderAmount ? Number(form.minOrderAmount) : 0,
          usageLimit: form.usageLimit ? Number(form.usageLimit) : 0,
          expiresAt: form.expiresAt || null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to create coupon");
      } else {
        toast.success("Coupon created!");
        setForm({ code: "", discountType: "percentage", discountValue: "", minOrderAmount: "", usageLimit: "", expiresAt: "" });
        setShowForm(false);
        fetchCoupons();
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this coupon?")) return;
    const res = await fetch("/api/coupons/" + id, { method: "DELETE" });
    if (res.ok) {
      toast.success("Coupon deleted");
      setCoupons((prev) => prev.filter((c) => c._id !== id));
    } else {
      toast.error("Failed to delete coupon");
    }
  };

  if (status === "loading" || loading) return <Loading text="Loading coupons..." />;
  if (!session || session.user.role !== "admin") return null;

  return (
    <div className="container-custom py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Manage Coupons</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary flex items-center gap-2">
          <FaPlus size={12} /> {showForm ? "Cancel" : "New Coupon"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="card p-6 mb-8 grid sm:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Coupon Code</label>
            <input
              type="text"
              required
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
              className="input-field"
              placeholder="e.g. SIGMA10"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Discount Type</label>
            <select
              value={form.discountType}
              onChange={(e) => setForm({ ...form, discountType: e.target.value })}
              className="input-field"
            >
              <option value="percentage">Percentage (%)</option>
              <option value="fixed">Fixed Amount (Rs.)</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Discount Value</label>
            <input
              type="number"
              required
              min="0"
              value={form.discountValue}
              onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
              className="input-field"
              placeholder={form.discountType === "percentage" ? "e.g. 10" : "e.g. 500"}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Minimum Order Amount (optional)</label>
            <input
              type="number"
              min="0"
              value={form.minOrderAmount}
              onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Usage Limit (0 = unlimited)</label>
            <input
              type="number"
              min="0"
              value={form.usageLimit}
              onChange={(e) => setForm({ ...form, usageLimit: e.target.value })}
              className="input-field"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Expiry Date (optional)</label>
            <input
              type="date"
              value={form.expiresAt}
              onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
              className="input-field"
            />
          </div>
          <div className="sm:col-span-2">
            <button type="submit" disabled={creating} className="btn-primary">
              {creating ? "Creating..." : "Create Coupon"}
            </button>
          </div>
        </form>
      )}

      {coupons.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <FaTag size={32} className="mx-auto mb-3 opacity-40" />
          <p>No coupons created yet.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {coupons.map((coupon) => (
            <div key={coupon._id} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-primary-700 text-lg">{coupon.code}</span>
                <button onClick={() => handleDelete(coupon._id)} className="text-gray-400 hover:text-red-500">
                  <FaTrash size={14} />
                </button>
              </div>
              <p className="text-sm text-gray-600">
                {coupon.discountType === "percentage"
                  ? coupon.discountValue + "% off"
                  : "Rs. " + coupon.discountValue.toLocaleString() + " off"}
              </p>
              {coupon.minOrderAmount > 0 && (
                <p className="text-xs text-gray-400 mt-1">Min order: Rs. {coupon.minOrderAmount.toLocaleString()}</p>
              )}
              <p className="text-xs text-gray-400 mt-1">
                Used: {coupon.usedCount} {coupon.usageLimit > 0 ? "/ " + coupon.usageLimit : "(unlimited)"}
              </p>
              {coupon.expiresAt && (
                <p className="text-xs text-gray-400 mt-1">
                  Expires: {new Date(coupon.expiresAt).toLocaleDateString()}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
