import mongoose from "mongoose";

const OrderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    image: String,
    price: Number,
    qty: Number,
  },
  { _id: false }
);

const OrderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    items: [OrderItemSchema],
    customer: {
      name: String,
      email: String,
      phone: String,
      address: String,
      city: String,
    },
    subtotal: Number,
    deliveryCharge: Number,
    discount: { type: Number, default: 0 },
    couponCode: { type: String, default: "" },
    total: Number,
    paymentMethod: {
      type: String,
      enum: ["COD", "JazzCash", "EasyPaisa", "Bank Transfer"],
      default: "COD",
    },
    paymentStatus: { type: String, enum: ["pending", "paid"], default: "pending" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    trackingHistory: [
      {
        status: String,
        note: String,
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);