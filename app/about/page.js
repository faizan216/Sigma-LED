import { FaLightbulb, FaUsers, FaAward, FaMapMarkerAlt } from "react-icons/fa";
import { ADDRESS, CONTACT_PHONE, CONTACT_EMAIL } from "@/lib/constants";

export const metadata = {
  title: "About Us",
  description: "Learn about Sigma LED Lights - Sheikhupura's trusted electronics store specializing in LED lights, bulbs, panels and more.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-primary-700 text-white py-14">
        <div className="container-custom text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">About Sigma LED Lights</h1>
          <p className="text-primary-100 max-w-2xl mx-auto">
            Lighting up homes and businesses across Pakistan with quality electronics since day one.
          </p>
        </div>
      </section>

      <section className="container-custom py-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="section-title mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Sigma LED Lights started right here on Alamgir Road, Sheikhupura, with a simple goal:
            make quality LED lighting and electronics accessible and affordable for every household
            and business in Pakistan. What began as a local shop has grown into a trusted name for
            LED lights, bulbs, downlights, panels, switches, wiring, fans and accessories.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We believe good lighting shouldn't be complicated or expensive. That's why we carefully
            source every product, test for quality, and offer fair prices with reliable delivery
            across the country — from same-city orders in 1-2 days to nationwide delivery in 3-5 days.
          </p>
        </div>
        <div className="aspect-video bg-gray-100 rounded-xl flex items-center justify-center">
          <span className="text-gray-400">Store / Team Photo</span>
        </div>
      </section>

      <section className="bg-white py-14 border-y border-gray-100">
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
              <FaLightbulb size={22} />
            </div>
            <p className="font-bold text-xl text-gray-800">500+</p>
            <p className="text-sm text-gray-500">Products</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
              <FaUsers size={22} />
            </div>
            <p className="font-bold text-xl text-gray-800">5000+</p>
            <p className="text-sm text-gray-500">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
              <FaAward size={22} />
            </div>
            <p className="font-bold text-xl text-gray-800">100%</p>
            <p className="text-sm text-gray-500">Quality Assured</p>
          </div>
          <div className="text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-primary-50 text-primary-600 flex items-center justify-center mb-3">
              <FaMapMarkerAlt size={22} />
            </div>
            <p className="font-bold text-xl text-gray-800">All Pakistan</p>
            <p className="text-sm text-gray-500">Delivery Coverage</p>
          </div>
        </div>
      </section>

      <section className="container-custom py-14">
        <h2 className="section-title text-center mb-10">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="card p-6">
            <h3 className="font-semibold text-gray-800 mb-2">Genuine Products</h3>
            <p className="text-sm text-gray-500">
              Every product is sourced and tested to meet quality standards before it reaches you.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-gray-800 mb-2">Fast, Reliable Delivery</h3>
            <p className="text-sm text-gray-500">
              1-2 day delivery locally, 3-5 days nationwide, with Cash on Delivery available.
            </p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold text-gray-800 mb-2">Real Support</h3>
            <p className="text-sm text-gray-500">
              Reach us directly on WhatsApp or call {CONTACT_PHONE} — real people, real answers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-10">
        <div className="container-custom text-center">
          <p className="text-gray-600">
            Visit us at <span className="font-medium text-gray-800">{ADDRESS}</span>
          </p>
          <p className="text-gray-600 mt-1">
            Or email us at{" "}
            <a href={"mailto:" + CONTACT_EMAIL} className="text-primary-600 hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}
