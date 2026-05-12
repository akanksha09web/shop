export const supportConfig = {
  brandName: "Akanksha Label",
  supportEmail: "support@akankshalabel.com",
  instagram: "@akankshalabel",
  threads: "@akankshalabel",
  location: "India",
  whatsappDisplay: "WhatsApp number not configured yet",
  whatsappE164: "",
};

export function whatsappLink(message = "Hi Akanksha Label, I need help with my order.") {
  if (!supportConfig.whatsappE164) return `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
  return `https://wa.me/${supportConfig.whatsappE164}?text=${encodeURIComponent(message)}`;
}
