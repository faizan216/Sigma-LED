require("dotenv").config({ path: ".env.local" });
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const MONGODB_URI = process.env.MONGODB_URI;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "ChangeThisPassword123!";

const UserSchema = new mongoose.Schema(
  {
    name: String,
    email: { type: String, unique: true },
    password: String,
    phone: String,
    role: { type: String, default: "customer" },
    addresses: Array,
    wishlist: Array,
    image: String,
  },
  { timestamps: true }
);

const CategorySchema = new mongoose.Schema(
  {
    name: { type: String, unique: true },
    slug: { type: String, unique: true },
    image: String,
    description: String,
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
const Category = mongoose.models.Category || mongoose.model("Category", CategorySchema);

const CATEGORIES = [
  { name: "LED Lights", slug: "led-lights", description: "Energy-efficient LED lighting solutions for home and office" },
  { name: "Bulbs", slug: "bulbs", description: "LED and energy-saver bulbs in various wattages" },
  { name: "Downlights", slug: "downlights", description: "Recessed ceiling lights for modern interiors" },
  { name: "Panels", slug: "panels", description: "LED panel lights for offices and commercial spaces" },
  { name: "Switches", slug: "switches", description: "Electrical switches and sockets" },
  { name: "Wiring", slug: "wiring", description: "Electrical wires and cables" },
  { name: "Fans", slug: "fans", description: "Ceiling and wall-mounted fans" },
  { name: "Accessories", slug: "accessories", description: "Electrical accessories and fittings" },
];

async function seed() {
  if (!MONGODB_URI) {
    console.error("MONGODB_URI is not set in .env.local. Please add it first.");
    process.exit(1);
  }

  console.log("Connecting to MongoDB...");
  await mongoose.connect(MONGODB_URI);
  console.log("Connected!");

  // Create admin user
  const existingAdmin = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existingAdmin) {
    console.log("Admin user already exists:", ADMIN_EMAIL);
    if (existingAdmin.role !== "admin") {
      existingAdmin.role = "admin";
      await existingAdmin.save();
      console.log("Updated existing user to admin role.");
    }
  } else {
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
    await User.create({
      name: "Admin",
      email: ADMIN_EMAIL.toLowerCase(),
      password: hashedPassword,
      role: "admin",
    });
    console.log("Admin user created!");
    console.log("Email:", ADMIN_EMAIL);
    console.log("Password:", ADMIN_PASSWORD);
  }

  // Create categories
  let createdCount = 0;
  for (const cat of CATEGORIES) {
    const exists = await Category.findOne({ slug: cat.slug });
    if (!exists) {
      await Category.create(cat);
      createdCount++;
    }
  }
  console.log(createdCount + " categories created (" + (CATEGORIES.length - createdCount) + " already existed).");

  console.log("\nSeed complete! You can now login to /admin with your admin credentials.");
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err.message);
  process.exit(1);
});
