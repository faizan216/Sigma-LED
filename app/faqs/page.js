"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { CONTACT_PHONE } from "@/lib/constants";

const FAQS = [
  {
    q: "What areas do you deliver to?",
    a: "We deliver all across Pakistan. Local deliveries within Sheikhupura take 1-2 days, while nationwide deliveries to other cities take 3-5 business days.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept Cash on Delivery (COD), JazzCash, EasyPaisa, and Bank Transfer. You can choose your preferred method at checkout.",
  },
  {
    q: "Can I order without creating an account?",
    a: "Yes, absolutely! You can checkout as a guest. However, creating an account lets you track orders, save wishlist items, and view your order history easily.",
  },
  {
    q: "How can I track my order?",
    a: "Once your order is placed, you'll receive an Order ID. Use it on our Track Order page to see real-time status updates, or contact us directly on WhatsApp.",
  },
  {
    q: "Do you offer warranty on LED lights?",
    a: "Yes, most of our LED products come with a manufacturer warranty. Warranty details are mentioned on each product page.",
  },
  {
    q: "What is your return and refund policy?",
    a: "We accept returns on defective or damaged products within 7 days of delivery. Please see our Refund Policy page for complete details.",
  },
  {
    q: "How do I place a bulk order?",
    a: "For bulk or wholesale orders, please contact us directly via WhatsApp or call " + CONTACT_PHONE + " for special pricing.",
  },
  {
    q: "Can I change or cancel my order after placing it?",
    a: "Orders can be modified or cancelled before they are confirmed/shipped. Please contact us as soon as possible via WhatsApp to make changes.",
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="container-custom py-14 max-w-3xl">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Frequently Asked Questions</h1>
        <p className="text-gray-500">Find quick answers to common questions</p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => (
          <div key={idx} className="card overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className="w-full flex items-center justify-between p-5 text-left"
            >
              <span className="font-medium text-gray-800 text-sm sm:text-base">{faq.q}</span>
              <FaChevronDown
                size={14}
                className={"text-gray-400 shrink-0 ml-3 transition-transform " + (openIndex === idx ? "rotate-180" : "")}
              />
            </button>
            {openIndex === idx && (
              <div className="px-5 pb-5 text-sm text-gray-500 leading-relaxed">{faq.a}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
