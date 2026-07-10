"use client";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import Loading from "@/components/Loading";
import { FaSearch, FaCheckCircle, FaWhatsapp, FaBox, FaTruck, FaHome, FaTimesCircle } from "react-icons/fa";

const STATUS_STEPS = [
  { key: "pending", label: "Order Placed", icon: FaBox },
  { key: "confirmed", label: "Confirmed", icon: FaCheckCircle },
  { key: "shipped", label: "Shipped", icon: FaTruck },
  { key: "delivered", label: "Delivered", icon: FaHome },
];

function TrackOrderContent() {
  const searchParams = useSearchParams();
  const initialOrderId = searchParams.get("orderId") || "";
  const whatsappLink = searchParams.get("whatsapp");

  const [orderIdInput, setOrderIdInput] = useState(initialOrderId);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const fetchOrder = async (id) => {
    if (!id.trim()) {
      toast.error("Please enter your order ID");
      return;
    }
    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch("/api/orders?orderId=" + encodeURIComponent(id.trim()));
      const data = await res.json();
      setOrder(data.order || null);
      if (!data.order) toast.error("Order not found. Please check your Order ID.");
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialOrderId) fetchOrder(initialOrderId);
    // eslint-disable-next-line
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchOrder(orderIdInput);
  };

  const currentStepIndex = order
    ? STATUS_STEPS.findIndex((s) => s.key === order.status)
    : -1;
  const isCancelled = order?.status === "cancelled";

  return (
    <div className="container-custom py-10 max-w-3xl">
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Track Your Order</h1>
        <p className="text-gray-500 text-sm mt-1">Enter your Order ID to check delivery status</p>
      </div>

      {whatsappLink && (
        <div className="card p-5 mb-6 bg-green-50 border-green-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            <p className="font-semibold text-gray-800 text-sm">Order placed successfully!</p>
            <p className="text-xs text-gray-500">Confirm your order details with us on WhatsApp</p>
          </div>
          
            href={decodeURIComponent(whatsappLink)}
            target="_blank"
            rel="noreferrer"
            className="bg-green-500 hover:bg-green-600 text-white text-sm font-medium px-5 py-2.5 rounded-lg flex items-center gap-2 whitespace-nowrap"
          >
            <FaWhatsapp size={16} /> Confirm on WhatsApp
          </a>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex gap-3 mb-10">
        <input
          type="text"
          value={orderIdInput}
          onChange={(e) => setOrderIdInput(e.target.value)}
          placeholder="Enter your Order ID (e.g. SLL12345678)"
          className="input-field"
        />
        <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2 whitespace-nowrap">
          <FaSearch size={12} /> Track
        </button>
      </form>

      {loading && <Loading text="Searching for your order..." />}

      {!loading && searched && !order && (
        <div className="text-center py-10 text-gray-400">
          <p>No order found with that ID. Please double-check and try again.</p>
        </div>
      )}

      {!loading && order && (
        <div className="card p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-5 border-b border-gray-100">
            <div>
              <p className="font-semibold text-gray-800">{order.orderId}</p>
              <p className="text-xs text-gray-500">
                Placed on {new Date(order.createdAt).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" })}
              </p>
            </div>
            <p className="font-bold text-gray-800">Rs. {order.total.toLocaleString()}</p>
          </div>

          {isCancelled ? (
            <div className="text-center py-8">
              <FaTimesCircle className="mx-auto text-red-500 mb-3" size={40} />
              <p className="font-semibold text-red-600">This order has been cancelled</p>
            </div>
          ) : (
            <div className="flex items-center justify-between mb-10 relative">
              {STATUS_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isCompleted = idx <= currentStepIndex;
                return (
                  <div key={step.key} className="flex-1 flex flex-col items-center relative z-10">
                    <div
                      className={
                        "w-11 h-11 rounded-full flex items-center justify-center mb-2 " +
                        (isCompleted ? "bg-primary-600 text-white" : "bg-gray-100 text-gray-400")
                      }
                    >
                      <Icon size={16} />
                    </div>
                    <p className={"text-xs text-center font-medium " + (isCompleted ? "text-gray-800" : "text-gray-400")}>
                      {step.label}
                    </p>
                    {idx < STATUS_STEPS.length - 1 && (
                      <div
                        className={
                          "absolute top-5 left-1/2 w-full h-0.5 -z-10 " +
                          (idx < currentStepIndex ? "bg-primary-600" : "bg-gray-100")
                        }
                      />
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-3 text-sm">Items</h3>
            <div className="space-y-2">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-600">{item.name} x{item.qty}</span>
                  <span className="text-gray-800 font-medium">Rs. {(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Delivery Address</h3>
              <p className="text-gray-500">{order.customer.name}</p>
              <p className="text-gray-500">{order.customer.address}, {order.customer.city}</p>
              <p className="text-gray-500">{order.customer.phone}</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Payment</h3>
              <p className="text-gray-500">Method: {order.paymentMethod}</p>
              <p className="text-gray-500 capitalize">Status: {order.paymentStatus}</p>
            </div>
          </div>
        </div>
      )}

      <p className="text-center text-sm text-gray-400 mt-8">
        Need help?{" "}
        <Link href="/contact" className="text-primary-600 hover:underline">
          Contact us
        </Link>
      </p>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={<Loading text="Loading..." />}>
      <TrackOrderContent />
    </Suspense>
  );
}
