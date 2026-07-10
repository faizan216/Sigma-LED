"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Loading from "@/components/Loading";
import {
  FaBox,
  FaShoppingBag,
  FaUsers,
  FaMoneyBillWave,
  FaExclamationTriangle,
  FaTags,
} from "react-icons/fa";

export default function AdminDashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/admin");
    } else if (status === "authenticated" && session.user.role !== "admin") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  useEffect(() => {
    if (status === "authenticated" && session.user.role === "admin") {
      fetch("/api/admin/stats")
        .then((res) => res.json())
        .then((data) => {
          setStats(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [status, session]);

  if (status === "loading" || loading || !stats) {
    return <Loading text="Loading admin dashboard..." />;
  }

  if (!session || session.user.role !== "admin") return null;

  const cards = [
    { label: "Total Revenue", value: "Rs. " + stats.totalRevenue.toLocaleString(), icon: FaMoneyBillWave, color: "bg-primary-50 text-primary-600" },
    { label: "Total Orders", value: stats.totalOrders, icon: FaShoppingBag, color: "bg-blue-50 text-blue-600" },
    { label: "Total Products", value: stats.totalProducts, icon: FaBox, color: "bg-purple-50 text-purple-600" },
    { label: "Total Users", value: stats.totalUsers, icon: FaUsers, color: "bg-orange-50 text-orange-600" },
  ];

  const quickLinks = [
    { href: "/admin/products", label: "Manage Products", icon: FaBox },
    { href: "/admin/orders", label: "Manage Orders", icon: FaShoppingBag },
    { href: "/admin/users", label: "Manage Users", icon: FaUsers },
    { href: "/admin/coupons", label: "Manage Coupons", icon: FaTags },
  ];

  return (
    <div className="container-custom py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card p-5">
              <div className={"w-11 h-11 rounded-full flex items-center justify-center mb-3 " + card.color}>
                <Icon size={18} />
              </div>
              <p className="text-xl font-bold text-gray-800">{card.value}</p>
              <p className="text-xs text-gray-500 mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid md:grid-cols-4 gap-4 mb-10">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="card p-5 flex items-center gap-3 hover:shadow-lg hover:border-primary-200 transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
                <Icon size={16} />
              </div>
              <p className="font-medium text-gray-800 text-sm">{link.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="font-semibold text-gray-800 mb-4">Order Status Overview</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Pending Orders</span>
              <span className="font-semibold text-yellow-600">{stats.pendingOrders}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Delivered Orders</span>
              <span className="font-semibold text-primary-600">{stats.deliveredOrders}</span>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <div className="flex items-center gap-2 mb-4">
            <FaExclamationTriangle className="text-orange-500" size={16} />
            <h2 className="font-semibold text-gray-800">Low Stock Alert</h2>
          </div>
          {stats.lowStockProducts.length === 0 ? (
            <p className="text-sm text-gray-400">All products are well stocked.</p>
          ) : (
            <div className="space-y-2">
              {stats.lowStockProducts.map((p) => (
                <div key={p._id} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{p.name}</span>
                  <span className="font-semibold text-red-500">{p.stock} left</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
