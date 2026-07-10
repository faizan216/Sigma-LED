import "./globals.css";
import AuthProvider from "@/components/AuthProvider";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: {
    default: "Sigma LED Lights | Electronics Store in Sheikhupura, Pakistan",
    template: "%s | Sigma LED Lights",
  },
  description:
    "Sigma LED Lights - Your trusted electronics store in Sheikhupura, Pakistan. Shop LED lights, bulbs, panels, downlights, switches, wiring, fans and accessories. Cash on delivery available nationwide.",
  keywords: [
    "LED lights Pakistan",
    "Sigma LED Lights",
    "electronics Sheikhupura",
    "LED bulbs",
    "LED panels",
    "downlights Pakistan",
  ],
  openGraph: {
    title: "Sigma LED Lights | Electronics Store in Sheikhupura, Pakistan",
    description:
      "Shop LED lights, bulbs, panels, switches, wiring, fans and more. Nationwide delivery across Pakistan.",
    type: "website",
    locale: "en_PK",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <Navbar />
              <main className="min-h-screen">{children}</main>
              <Footer />
              <WhatsAppButton />
              <Toaster position="top-center" toastOptions={{ duration: 2500 }} />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}