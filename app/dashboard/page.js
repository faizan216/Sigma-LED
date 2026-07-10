"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { FaBox, FaHeart, FaUser, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import Loading from "@/components/Loading";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetch("/api/orders")
        .then((res) => res.json())
        .then((data) => {
          setOrders(data.orders || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [status]);

  if (status === "loading" || loading) {
    return <Loading text="Loading your dashboard..." />;
  }

  if (!session) return null;

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="container-custom py-10">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
          Welcome, {session.user.name}
        </h1>
        <p className="text-gray-500 text-sm mt-1">{session.user.email}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
        <div className="card p-5 text-center">
          <p className="text-2xl font-bold text-primary-700">{orders.length}</p>
          <p className="text-xs text-gray-500 mt-1">Total Orders</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-2xl font-bold text-primary-700">
            {orders.filter((o) => o.status === "pending" || o.status === "confirmed").length}
          </p>
          <p className="text-xs text-gray-500 mt-1">Active Orders</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-2xl font-bold text-primary-700">
            {orders.filter((o) => o.status === "delivered").length}
          </p>
          <p className="text-xs text-gray-500 mt-1">Delivered</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-2xl font-bold text-primary-700">
            Rs. {orders.reduce((sum, o) => sum + (o.total || 0), 0).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Total Spent</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <Link href="/dashboard/orders" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
            <FaBox size={20} />
          </div>
          <div>
            <p className="font-semibold text-gray-800">My Orders</p>
            <p className="text-xs text-gray-500">View order history</p>
          </div>
        </Link>
        <Link href="/wishlist" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
            <FaHeart size={20} />
          </div>
          <div>
            <p className="font-semibold text-gray-800">Wishlist</p>
            <p className="text-xs text-gray-500">Saved products</p>
          </div>
        </Link>
        <Link href="/dashboard/profile" className="card p-6 flex items-center gap-4 hover:shadow-lg transition-shadow">
          <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
            <FaUser size={20} />
          </div>
          <div>
            <p className="font-semibold text-gray-800">Profile</p>
            <p className="text-xs text-gray-500">Manage account details</p>
          </div>
        </Link>
      </div>

      <div className="card p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-800">Recent Orders</h2>
          <Link href="/dashboard/orders" className="text-sm text-primary-600 hover:underline flex items-center gap-1">
            View All <FaArrowRight size={10} />
          </Link>
        </div>

        {recentOrders.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <p>No orders yet.</p>
            <Link href="/shop" className="text-primary-600 hover:underline text-sm mt-2 inline-block">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order._id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800 text-sm">{order.orderId}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()} • {order.items.length} items
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={
                      "text-xs font-medium px-2.5 py-1 rounded-full capitalize " +
                      (order.status === "delivered"
                        ? "bg-primary-100 text-primary-700"
                        : order.status === "cancelled"
                        ? "bg-red-100 text-red-600"
                        : "bg-yellow-100 text-yellow-700")
                    }
                  >
                    {order.status}
                  </span>
                  <p className="font-semibold text-gray-800 text-sm">
                    Rs. {order.total.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
