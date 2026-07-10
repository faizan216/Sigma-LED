import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Coupon from "@/models/Coupon";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  await connectDB();
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  return NextResponse.json({ coupons });
}

export async function POST(req) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }
  await connectDB();
  const body = await req.json();
  const coupon = await Coupon.create(body);
  return NextResponse.json({ coupon }, { status: 201 });
}

// Validate a coupon code (used at checkout, public)
export async function PUT(req) {
  await connectDB();
  const { code, subtotal } = await req.json();
  const coupon = await Coupon.findOne({ code: code.toUpperCase(), active: true });

  if (!coupon) return NextResponse.json({ error: "Invalid coupon code" }, { status: 404 });
  if (coupon.expiresAt && new Date() > coupon.expiresAt) {
    return NextResponse.json({ error: "Coupon expired" }, { status: 400 });
  }
  if (subtotal < (coupon.minOrderAmount || 0)) {
    return NextResponse.json(
      { error: `Minimum order of Rs. ${coupon.minOrderAmount} required` },
      { status: 400 }
    );
  }
  if (coupon.usageLimit > 0 && coupon.usedCount >= coupon.usageLimit) {
    return NextResponse.json({ error: "Coupon usage limit reached" }, { status: 400 });
  }

  const discount =
    coupon.discountType === "percentage"
      ? Math.round((subtotal * coupon.discountValue) / 100)
      : coupon.discountValue;

  return NextResponse.json({ discount, coupon });
}