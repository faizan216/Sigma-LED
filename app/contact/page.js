"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaClock } from "react-icons/fa";
import { ADDRESS, CONTACT_PHONE, CONTACT_EMAIL, WHATSAPP_NUMBER } from "@/lib/constants";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Failed to send message");
      } else {
        toast.success(data.message || "Message sent!");
        setForm({ name: "", email: "", message: "" });
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container-custom py-14">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Get in Touch</h1>
        <p className="text-gray-500">We'd love to hear from you. Reach out anytime.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-5">
          <div className="card p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaMapMarkerAlt size={18} />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Our Location</p>
              <p className="text-sm text-gray-500">{ADDRESS}</p>
            </div>
          </div>

          <div className="card p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaPhone size={18} />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Phone</p>
              <a href={"tel:" + CONTACT_PHONE} className="text-sm text-gray-500 hover:text-primary-600">
                {CONTACT_PHONE}
              </a>
            </div>
          </div>

          <div className="card p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaEnvelope size={18} />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Email</p>
              <a href={"mailto:" + CONTACT_EMAIL} className="text-sm text-gray-500 hover:text-primary-600">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="card p-5 flex items-start gap-4">
            <div className="w-11 h-11 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center shrink-0">
              <FaClock size={18} />
            </div>
            <div>
              <p className="font-semibold text-gray-800">Business Hours</p>
              <p className="text-sm text-gray-500">Mon - Sat: 9:00 AM - 9:00 PM</p>
            </div>
          </div>

          
            href={"https://wa.me/" + WHATSAPP_NUMBER}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-medium py-3 rounded-lg transition-colors"
          >
            <FaWhatsapp size={18} /> Chat with us on WhatsApp
          </a>
        </div>

        <form onSubmit={handleSubmit} className="card p-6 space-y-4 h-fit">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Your Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input-field"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Your Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field"
              placeholder="john@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Message</label>
            <textarea
              required
              rows={5}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input-field resize-none"
              placeholder="How can we help you?"
            />
          </div>
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
