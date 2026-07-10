"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowRight } from "react-icons/fa";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQty, subtotal } = useCart();
  const router = useRouter();

  if (cart.length === 0) {
    return (
      <div className="container-custom py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-5">
          <FaShoppingBag size={32} />
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h1>
        <p className="text-gray-500 mb-6">Looks like you haven't added anything yet.</p>
        <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
          Start Shopping <FaArrowRight size={12} />
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-10">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.product} className="card p-4 flex items-center gap-4">
              <img
                src={item.image || "/images/placeholder.png"}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg bg-gray-50 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 line-clamp-1">{item.name}</p>
                <p className="text-primary-700 font-bold text-sm mt-1">
                  Rs. {item.price.toLocaleString()}
                </p>
              </div>
              <div className="flex items-center border border-gray-200 rounded-lg shrink-0">
                <button
                  onClick={() => updateQty(item.product, item.qty - 1)}
                  className="p-2 hover:bg-gray-50 text-gray-600"
                >
                  <FaMinus size={10} />
                </button>
                <span className="px-3 text-sm font-medium">{item.qty}</span>
                <button
                  onClick={() => updateQty(item.product, item.qty + 1)}
                  className="p-2 hover:bg-gray-50 text-gray-600"
                >
                  <FaPlus size={10} />
                </button>
              </div>
              <p className="font-semibold text-gray-800 w-24 text-right shrink-0 hidden sm:block">
                Rs. {(item.price * item.qty).toLocaleString()}
              </p>
              <button
                onClick={() => removeFromCart(item.product)}
                aria-label="Remove item"
                className="text-gray-400 hover:text-red-500 shrink-0"
              >
                <FaTrash size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div>
          <div className="card p-6 sticky top-24">
            <h2 className="font-semibold text-gray-800 mb-4">Order Summary</h2>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.reduce((s, i) => s + i.qty, 0)} items)</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-4 mb-5">
              <div className="flex justify-between font-bold text-gray-800">
                <span>Total</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => router.push("/checkout")}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              Proceed to Checkout <FaArrowRight size={12} />
            </button>
            <Link href="/shop" className="block text-center text-sm text-primary-600 hover:underline mt-4">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
