import Link from "next/link";
import { FaFacebook, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaLightbulb } from "react-icons/fa";
import { CONTACT_EMAIL, CONTACT_PHONE, ADDRESS, WHATSAPP_NUMBER } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      <div className="container-custom py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-primary-600 flex items-center justify-center text-white">
              <FaLightbulb />
            </div>
            <span className="font-bold text-white text-lg">Sigma LED Lights</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            Your trusted electronics store in Sheikhupura for LED lights, bulbs, panels,
            switches, wiring and more — quality products, fair prices, fast delivery.
          </p>
          <div className="flex gap-3 mt-4">
            <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
              <FaFacebook />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
              <FaInstagram />
            </a>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer" className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
              <FaWhatsapp />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/shop" className="hover:text-primary-500">Shop</Link></li>
            <li><Link href="/categories" className="hover:text-primary-500">Categories</Link></li>
            <li><Link href="/about" className="hover:text-primary-500">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-primary-500">Contact Us</Link></li>
            <li><Link href="/track-order" className="hover:text-primary-500">Track Order</Link></li>
            <li><Link href="/faqs" className="hover:text-primary-500">FAQs</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy-policy" className="hover:text-primary-500">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-primary-500">Terms & Conditions</Link></li>
            <li><Link href="/refund-policy" className="hover:text-primary-500">Refund Policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <FaMapMarkerAlt className="mt-1 text-primary-500 shrink-0" />
              <span>{ADDRESS}</span>
            </li>
            <li className="flex items-center gap-2">
              <FaPhone className="text-primary-500 shrink-0" />
              <a href={`tel:${CONTACT_PHONE}`} className="hover:text-primary-500">{CONTACT_PHONE}</a>
            </li>
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-primary-500 shrink-0" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary-500">{CONTACT_EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-800 py-4">
        <p className="text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Sigma LED Lights. All rights reserved. | Sheikhupura, Punjab, Pakistan
        </p>
      </div>
    </footer>
  );
}