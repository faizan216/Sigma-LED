"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaTachometerAlt,
  FaBox,
  FaShoppingBag,
  FaUsers,
  FaTags,
  FaArrowLeft,
} from "react-icons/fa";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: FaTachometerAlt },
  { href: "/admin/products", label: "Products", icon: FaBox },
  { href: "/admin/orders", label: "Orders", icon: FaShoppingBag },
  { href: "/admin/users", label: "Users", icon: FaUsers },
  { href: "/admin/coupons", label: "Coupons", icon: FaTags },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container-custom py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="card p-4 sticky top-24">
              <Link href="/" className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-4 pb-4 border-b border-gray-100">
                <FaArrowLeft size={12} /> Back to Store
              </Link>
              <nav className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={
                        "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors " +
                        (isActive
                          ? "bg-primary-600 text-white"
                          : "text-gray-600 hover:bg-gray-50")
                      }
                    >
                      <Icon size={15} />
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Page Content */}
          <div className="lg:col-span-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
