export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME || "Sigma LED Lights";
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923029282372";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "usmanmalik801@gmail.com";
export const CONTACT_PHONE = process.env.NEXT_PUBLIC_CONTACT_PHONE || "+923029282372";
export const ADDRESS = process.env.NEXT_PUBLIC_ADDRESS || "Alamgir Road, Sheikhupura, Punjab, Pakistan";

export const CATEGORIES = [
  { name: "LED Lights", slug: "led-lights" },
  { name: "Bulbs", slug: "bulbs" },
  { name: "Downlights", slug: "downlights" },
  { name: "Panels", slug: "panels" },
  { name: "Switches", slug: "switches" },
  { name: "Wiring", slug: "wiring" },
  { name: "Fans", slug: "fans" },
  { name: "Accessories", slug: "accessories" },
];

export const DELIVERY_ZONES = [
  { zone: "Local (Sheikhupura & nearby)", charge: 150, time: "1-2 days" },
  { zone: "Major Cities (Lahore, Faisalabad, etc.)", charge: 250, time: "2-3 days" },
  { zone: "Nationwide (Rest of Pakistan)", charge: 350, time: "3-5 days" },
];

export function buildWhatsAppOrderMessage(order) {
  const lines = [
    `*New Order - ${SITE_NAME}*`,
    `Order ID: ${order.orderId || "N/A"}`,
    "",
    "*Items:*",
    ...order.items.map(
      (i) => `- ${i.name} x${i.qty} = Rs. ${(i.price * i.qty).toLocaleString()}`
    ),
    "",
    `*Subtotal:* Rs. ${order.subtotal?.toLocaleString()}`,
    `*Delivery:* Rs. ${order.deliveryCharge?.toLocaleString()}`,
    `*Total:* Rs. ${order.total?.toLocaleString()}`,
    "",
    `*Customer:* ${order.customer?.name}`,
    `*Phone:* ${order.customer?.phone}`,
    `*Address:* ${order.customer?.address}, ${order.customer?.city}`,
    `*Payment Method:* ${order.paymentMethod}`,
  ];
  return encodeURIComponent(lines.join("\n"));
}

export function getWhatsAppLink(message, number = WHATSAPP_NUMBER) {
  return `https://wa.me/${number}?text=${message}`;
}