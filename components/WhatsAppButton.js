"use client";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export default function WhatsAppButton({ message = "Hi! I'm interested in your products." }) {
  const link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);

  return (
    <a href={link} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center animate-bounce">
      <FaWhatsapp size={28} />
    </a>
  );
}