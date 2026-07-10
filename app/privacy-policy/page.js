import { CONTACT_EMAIL, CONTACT_PHONE, ADDRESS } from "@/lib/constants";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Sigma LED Lights - how we collect, use and protect your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container-custom py-14 max-w-3xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-400 mb-8">Last updated: January 2026</p>

      <div className="prose-sm space-y-6 text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Introduction</h2>
          <p>
            Sigma LED Lights ("we", "us", "our") operates this website to sell LED lights and
            electronics. This Privacy Policy explains how we collect, use, and protect your
            personal information when you use our website and services.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">2. Information We Collect</h2>
          <p>We collect information you provide directly to us, including:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Name, email address, and phone number when you create an account</li>
            <li>Delivery address and city when you place an order</li>
            <li>Payment method preference (we do not store card or account numbers)</li>
            <li>Order history and product reviews you submit</li>
            <li>Messages sent through our contact form or WhatsApp</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">3. How We Use Your Information</h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Process and deliver your orders</li>
            <li>Communicate with you about your order status</li>
            <li>Respond to your inquiries and provide customer support</li>
            <li>Improve our products and website experience</li>
            <li>Send promotional offers (only if you opt in)</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Information Sharing</h2>
          <p>
            We do not sell or rent your personal information to third parties. We may share
            necessary delivery details with our courier partners solely to fulfill your orders.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">5. Data Security</h2>
          <p>
            We implement reasonable security measures, including password hashing and secure
            database access, to protect your personal information from unauthorized access.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Your Rights</h2>
          <p>
            You may access, update, or request deletion of your account information at any time
            by contacting us or through your account dashboard.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy, please contact us at{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className="text-primary-600 hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            or call {CONTACT_PHONE}. Our address: {ADDRESS}.
          </p>
        </section>
      </div>
    </div>
  );
}
