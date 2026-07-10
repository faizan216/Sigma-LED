import { CONTACT_EMAIL, CONTACT_PHONE, WHATSAPP_NUMBER } from "@/lib/constants";

export const metadata = {
  title: "Refund Policy",
  description: "Refund and Return Policy for Sigma LED Lights.",
};

export default function RefundPolicyPage() {
  return (
    <div className="container-custom py-14 max-w-3xl">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">Refund & Return Policy</h1>
      <p className="text-sm text-gray-400 mb-8">Last updated: January 2026</p>

      <div className="space-y-6 text-gray-600 leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">1. Return Eligibility</h2>
          <p>
            We accept returns within 7 days of delivery if the product is defective, damaged
            during shipping, or significantly different from what was ordered. Products must be
            unused, in original packaging, with all accessories included.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">2. Non-Returnable Items</h2>
          <p>The following items cannot be returned unless defective on arrival:</p>
          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Products showing signs of use or installation</li>
            <li>Items without original packaging or accessories</li>
            <li>Custom or special-order items</li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">3. How to Request a Return</h2>
          <p>
            To initiate a return, contact us via WhatsApp or email within 7 days of delivery with
            your Order ID and a description or photo of the issue. Our team will guide you
            through the process.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">4. Refund Process</h2>
          <p>
            Once we receive and inspect the returned item, we will notify you of the approval
            status. Approved refunds are processed within 5-7 business days via the original
            payment method, or as store credit for Cash on Delivery orders.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">5. Exchanges</h2>
          <p>
            If you received a defective or wrong item, we offer free exchanges for the correct
            product, subject to availability. Contact us to arrange an exchange.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">6. Return Shipping</h2>
          <p>
            If the return is due to our error (wrong or defective item), we cover return shipping
            costs. If the return is due to a change of mind, the customer is responsible for
            return shipping costs.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-2">7. Contact Us</h2>
          <p>
            For any return or refund inquiries, reach us at{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className="text-primary-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
            , call {CONTACT_PHONE}, or message us on{" "}
            
              href={"https://wa.me/" + WHATSAPP_NUMBER}
              target="_blank"
              rel="noreferrer"
              className="text-primary-600 hover:underline"
            >
              WhatsApp
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
