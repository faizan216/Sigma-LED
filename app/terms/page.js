import { CONTACT_EMAIL, CONTACT_PHONE } from "@/lib/constants";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for shopping at Sigma LED Lights.",
};

export default function TermsPage() {
  return (
    <div className="container-custom py-14 max-w-3xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Terms & Conditions</h1>
      <p className="text-sm text-gray-400 mb-8">Last updated: January 2026</p>

      <div className="space-y-6 text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Acceptance of Terms</h2>
          <p>
            By accessing and using the Sigma LED Lights website, you agree to be bound by these
            Terms and Conditions. If you do not agree, please do not use our website or services.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">2. Products and Pricing</h2>
          <p>
            We make every effort to display accurate product descriptions, images, and prices.
            However, we reserve the right to correct any errors and to change prices without
            prior notice. All prices are listed in Pakistani Rupees (PKR).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">3. Orders</h2>
          <p>
            Placing an order constitutes an offer to purchase. We reserve the right to refuse or
            cancel any order due to product unavailability, pricing errors, or suspected
            fraudulent activity. You will be notified if your order is cancelled.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Payment</h2>
          <p>
            We accept Cash on Delivery (COD), JazzCash, EasyPaisa, and Bank Transfer. For
            non-COD payments, orders will be processed after payment confirmation.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">5. Delivery</h2>
          <p>
            Delivery times are estimates and may vary due to courier delays, weather, or other
            circumstances beyond our control. Local deliveries (Sheikhupura) typically take 1-2
            days; nationwide deliveries take 3-5 days.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Product Warranty</h2>
          <p>
            Applicable warranty terms are listed on individual product pages. Warranty covers
            manufacturing defects only and does not cover misuse, accidental damage, or
            unauthorized repairs.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Limitation of Liability</h2>
          <p>
            Sigma LED Lights shall not be liable for any indirect, incidental, or consequential
            damages arising from the use of our products or website.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">8. Changes to Terms</h2>
          <p>
            We reserve the right to update these Terms at any time. Continued use of our website
            after changes constitutes acceptance of the revised Terms.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">9. Contact Us</h2>
          <p>
            Questions about these Terms can be sent to{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className="text-primary-600 hover:underline">
              {CONTACT_EMAIL}
            </a>{" "}
            or {CONTACT_PHONE}.
          </p>
        </section>
      </div>
    </div>
  );
}
