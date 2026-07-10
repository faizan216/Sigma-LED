"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Loading from "@/components/Loading";
import { FaBox } from "react-icons/fa";

export default function DashboardOrdersPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/dashboard/orders");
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
    return <Loading text="Loading orders..." />;
  }

  if (!session) return null;

  return (
    <div className="container-custom py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <FaBox size={40} className="mx-auto mb-4 opacity-40" />
          <p>You haven't placed any orders yet.</p>
          <Link href="/shop" className="text-primary-600 hover:underline text-sm mt-2 inline-block">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-4 border-b border-gray-100">
                <div>
                  <p className="font-semibold text-gray-800">{order.orderId}</p>
                  <p className="text-xs text-gray-500">
                    Placed on {new Date(order.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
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
              </div>

              <div className="space-y-2 mb-4">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name} x{item.qty}</span>
                    <span className="text-gray-800 font-medium">
                      Rs. {(item.price * item.qty).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <p className="text-sm text-gray-500">
                  Payment: <span className="font-medium text-gray-700">{order.paymentMethod}</span>
                </p>
                <div className="flex items-center gap-4">
                  <p className="font-bold text-gray-800">Rs. {order.total.toLocaleString()}</p>
                  <Link
                    href={"/track-order?orderId=" + order.orderId}
                    className="text-primary-600 text-sm font-medium hover:underline"
                  >
                    Track Order
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
