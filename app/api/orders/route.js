import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";
import Product from "@/models/Product";
import Coupon from "@/models/Coupon";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

function generateOrderId() {
  return "SLL" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 90 + 10);
}

// POST /api/orders - create order (guest or logged in)
export async function POST(req) {
  try {
    await connectDB();
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const { items, customer, paymentMethod, couponCode, deliveryCharge = 0 } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
    }
    if (!customer?.name || !customer?.phone || !customer?.address || !customer?.city) {
      return NextResponse.json({ error: "Customer details incomplete" }, { status: 400 });
    }

    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    let discount = 0;
    if (couponCode) {
      const coupon = await Coupon.findOne({ code: couponCode.toUpperCase(), active: true });
      if (coupon && subtotal >= (coupon.minOrderAmount || 0)) {
        discount =
          coupon.discountType === "percentage"
            ? Math.round((subtotal * coupon.discountValue) / 100)
            : coupon.discountValue;
        coupon.usedCount += 1;
        await coupon.save();
      }
    }

    const total = subtotal + deliveryCharge - discount;

    const order = await Order.create({
      orderId: generateOrderId(),
      user: session?.user?.id || null,
      items,
      customer,
      subtotal,
      deliveryCharge,
      discount,
      couponCode: couponCode || "",
      total,
      paymentMethod,
      trackingHistory: [{ status: "pending", note: "Order placed" }],
    });

    // Reduce stock
    for (const item of items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.qty, sold: item.qty },
      });
    }

    return NextResponse.json({ order }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

// GET /api/orders - list orders (admin: all, user: own, or lookup by orderId for tracking)
export async function GET(req) {
  try {
    const session = await getServerSession(authOptions);
    await connectDB();
    const { searchParams } = new URL(req.url);
    const orderId = searchParams.get("orderId");

    if (orderId) {
      const order = await Order.findOne({ orderId });
      return NextResponse.json({ order });
    }

    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const query = session.user.role === "admin" ? {} : { user: session.user.id };
    const orders = await Order.find(query).sort({ createdAt: -1 });

    return NextResponse.json({ orders });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}