"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import Loading from "@/components/Loading";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const STATUS_OPTIONS = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function AdminOrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin/orders");
    } else if (status === "authenticated" && session.user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated" && session.user.role === "admin") {
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          setOrders(data.orders || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [status, session]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    try {
      const res = await fetch("/api/orders/" + orderId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to update order");
      } else {
        toast.success("Order status updated to " + newStatus);
        setOrders((prev) =>
          prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
        );
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setUpdatingId(null);
    }
  };

  if (status === "loading" || loading) return <Loading text="Loading orders..." />;
  if (!session || session.user.role !== "admin") return null;

  const filteredOrders = filterStatus === "all" ? orders : orders.filter((o) => o.status === filterStatus);

  return (
    <div className="container-custom py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Manage Orders</h1>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="input-field text-sm w-auto"
        >
          <option value="all">All Orders ({orders.length})</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.charAt(0).toUpperCase() + s.slice(1)} ({orders.filter((o) => o.status === s).length})
            </option>
          ))}
        </select>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <p>No orders found for this filter.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map((order) => (
            <div key={order._id} className="card overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
                className="w-full flex flex-wrap items-center justify-between gap-3 p-4 text-left"
              >
                <div className="flex items-center gap-4">
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{order.orderId}</p>
                    <p className="text-xs text-gray-500">
                      {order.customer.name} • {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={
                      "text-xs font-medium px-3 py-1.5 rounded-full capitalize " +
                      (order.status === "delivered"
                        ? "bg-primary-100 text-primary-700"
                        : order.status === "cancelled"
                        ? "bg-red-100 text-red-600"
                        : order.status === "shipped"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-yellow-100 text-yellow-700")
                    }
                  >
                    {order.status}
                  </span>
                  <p className="font-semibold text-gray-800 text-sm">
                    Rs. {order.total.toLocaleString()}
                  </p>
                  {expandedId === order._id ? <FaChevronUp size={12} /> : <FaChevronDown size={12} />}
                </div>
              </button>

              {expandedId === order._id && (
                <div className="p-4 border-t border-gray-100 bg-gray-50">
                  <div className="grid sm:grid-cols-2 gap-6 mb-4">
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Customer</h3>
                      <p className="text-sm text-gray-700">{order.customer.name}</p>
                      <p className="text-sm text-gray-700">{order.customer.phone}</p>
                      <p className="text-sm text-gray-700">{order.customer.address}, {order.customer.city}</p>
                      {order.customer.email && <p className="text-sm text-gray-700">{order.customer.email}</p>}
                    </div>
                    <div>
                      <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Payment</h3>
                      <p className="text-sm text-gray-700">Method: {order.paymentMethod}</p>
                      <p className="text-sm text-gray-700 capitalize">Status: {order.paymentStatus}</p>
                      {order.couponCode && <p className="text-sm text-gray-700">Coupon: {order.couponCode}</p>}
                    </div>
                  </div>

                  <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">Items</h3>
                  <div className="space-y-1 mb-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600">{item.name} x{item.qty}</span>
                        <span className="text-gray-800">Rs. {(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-gray-200">
                    <span className="text-sm font-medium text-gray-700">Update Status:</span>
                    {STATUS_OPTIONS.map((s) => (
                      <button
                        key={s}
                        onClick={() => handleStatusChange(order._id, s)}
                        disabled={updatingId === order._id || order.status === s}
                        className={
                          "text-xs font-medium px-3 py-1.5 rounded-lg capitalize transition-colors " +
                          (order.status === s
                            ? "bg-primary-600 text-white cursor-default"
                            : "bg-white border border-gray-200 text-gray-600 hover:border-primary-400")
                        }
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
