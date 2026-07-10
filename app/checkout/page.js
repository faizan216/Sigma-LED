"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";
import { DELIVERY_ZONES, buildWhatsAppOrderMessage, getWhatsAppLink } from "@/lib/constants";
import { FaTag, FaCheckCircle } from "react-icons/fa";

const LOCAL_CITIES = ["sheikhupura"];
const MAJOR_CITIES = ["lahore", "faisalabad", "gujranwala", "sialkot", "multan"];

function getDeliveryCharge(city) {
  const normalized = (city || "").trim().toLowerCase();
  if (LOCAL_CITIES.includes(normalized)) return DELIVERY_ZONES[0].charge;
  if (MAJOR_CITIES.includes(normalized)) return DELIVERY_ZONES[1].charge;
  return DELIVERY_ZONES[2].charge;
}

export default function CheckoutPage() {
  const { cart, subtotal, clearCart } = useCart();
  const { data: session } = useSession();
  const router = useRouter();

  const [customer, setCustomer] = useState({
    name: session?.user?.name || "",
    email: session?.user?.email || "",
    phone: "",
    address: "",
    city: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [placing, setPlacing] = useState(false);

  const deliveryCharge = customer.city ? getDeliveryCharge(customer.city) : 0;
  const total = subtotal + deliveryCharge - couponDiscount;

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setApplyingCoupon(true);
    try {
      const res = await fetch("/api/coupons", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponCode, subtotal }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Invalid coupon");
        setCouponDiscount(0);
        setCouponApplied(false);
      } else {
        setCouponDiscount(data.discount);
        setCouponApplied(true);
        toast.success("Coupon applied! Rs. " + data.discount.toLocaleString() + " off");
      }
    } catch (err) {
      toast.error("Failed to apply coupon");
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    if (!customer.city.trim()) {
      toast.error("Please enter your city");
      return;
    }

    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          customer,
          paymentMethod,
          couponCode: couponApplied ? couponCode : "",
          deliveryCharge,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to place order");
        setPlacing(false);
        return;
      }

      toast.success("Order placed successfully!");
      const message = buildWhatsAppOrderMessage(data.order);
      const link = getWhatsAppLink(message);
      clearCart();
      router.push("/track-order?orderId=" + data.order.orderId + "&whatsapp=" + encodeURIComponent(link));
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
      setPlacing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
        <p className="text-gray-500">Add some products before checking out.</p>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Customer + Payment */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold text-gray-800 mb-4">Delivery Details</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-2">Full Name</label>
                <input
                  type="text"
                  required
                  value={customer.name}
                  onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="03XX-XXXXXXX"
                  value={customer.phone}
                  onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">Email (optional)</label>
                <input
                  type="email"
                  value={customer.email}
                  onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                  className="input-field"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium text-gray-700 block mb-2">Full Address</label>
                <textarea
                  required
                  rows={3}
                  value={customer.address}
                  onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                  className="input-field resize-none"
                  placeholder="House #, Street, Area"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-2">City</label>
                <input
                  type="text"
                  required
                  value={customer.city}
                  onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                  className="input-field"
                  placeholder="e.g. Sheikhupura, Lahore"
                />
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-gray-800 mb-4">Payment Method</h2>
            <div className="space-y-3">
              {[
                { value: "COD", label: "Cash on Delivery", desc: "Pay when your order arrives" },
                { value: "JazzCash", label: "JazzCash", desc: "Pay via JazzCash mobile account" },
                { value: "EasyPaisa", label: "EasyPaisa", desc: "Pay via EasyPaisa mobile account" },
                { value: "Bank Transfer", label: "Bank Transfer", desc: "Transfer to our bank account" },
              ].map((method) => (
                <label
                  key={method.value}
                  className={
                    "flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-colors " +
                    (paymentMethod === method.value
                      ? "border-primary-600 bg-primary-50"
                      : "border-gray-200 hover:border-gray-300")
                  }
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method.value}
                    checked={paymentMethod === method.value}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-primary-600"
                  />
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{method.label}</p>
                    <p className="text-xs text-gray-500">{method.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            {paymentMethod !== "COD" && (
              <p className="text-xs text-gray-500 mt-4 bg-gray-50 p-3 rounded-lg">
                Account details will be sent to you via WhatsApp after order confirmation.
              </p>
            )}
          </div>
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="font-semibold text-gray-800 mb-4">Order Summary</h2>

            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product} className="flex justify-between text-sm">
                  <span className="text-gray-600 line-clamp-1 flex-1 mr-2">
                    {item.name} x{item.qty}
                  </span>
                  <span className="text-gray-800 font-medium shrink-0">
                    Rs. {(item.price * item.qty).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon code"
                className="input-field text-sm"
                disabled={couponApplied}
              />
              <button
                type="button"
                onClick={handleApplyCoupon}
                disabled={applyingCoupon || couponApplied}
                className="btn-outline text-sm px-4 whitespace-nowrap flex items-center gap-1"
              >
                {couponApplied ? <FaCheckCircle size={12} /> : <FaTag size={12} />}
                {couponApplied ? "Applied" : "Apply"}
              </button>
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery {customer.city ? "" : "(enter city)"}</span>
                <span>Rs. {deliveryCharge.toLocaleString()}</span>
              </div>
              {couponDiscount > 0 && (
                <div className="flex justify-between text-primary-600">
                  <span>Coupon Discount</span>
                  <span>- Rs. {couponDiscount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between font-bold text-gray-800 text-base border-t border-gray-100 pt-3">
                <span>Total</span>
                <span>Rs. {total.toLocaleString()}</span>
              </div>
            </div>

            <button type="submit" disabled={placing} className="btn-primary w-full mt-5">
              {placing ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
