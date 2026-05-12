import type { Category } from "../types";

export const faqItems = [
  {
    question: "What countries do you ship to?",
    answer: "Akanksha Label currently ships across India. International shipping can be added when the backend is connected.",
  },
  {
    question: "How long does shipping take?",
    answer: "Most prepaid orders are packed within 24-48 hours and delivered in 3-7 working days depending on the city.",
  },
  {
    question: "How can I track my order?",
    answer: "Use the Track Order page with your order ID, phone number, or email to view the mock delivery timeline.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "The checkout placeholder supports UPI, cards, net banking, wallets, and COD labels for future integration.",
  },
  {
    question: "Can I return or exchange my order?",
    answer: "Eligible unused items can be exchanged or returned according to the return policy once your real operations rules are connected.",
  },
  {
    question: "How do I choose the right size?",
    answer: "Each product includes a size guide and fit notes. For fitted silhouettes, choose your usual size; for relaxed styling, size up.",
  },
];

export const reviews = [
  "Felt so beautiful wearing this.",
  "The fit is perfect and the fabric feels premium.",
  "This dress made my birthday outfit so special.",
  "Soft, elegant and exactly like the pictures.",
  "The co-ord set is dreamy and so easy to style.",
  "Packaging felt luxe and the color was perfect.",
  "My new favorite everyday kurti.",
  "So feminine without feeling overdone.",
  "The skirt drapes beautifully.",
  "Got compliments all evening.",
  "Loved the soft sleeves and finish.",
  "Perfect for brunch and pictures.",
];

export const collectionVisuals: Array<{ title: Category; image: string; note: string }> = [
  { title: "Dresses", image: "/images/product-soft-bloom-floral-dress.png", note: "Romantic silhouettes" },
  { title: "Co-ord Sets", image: "/images/product-blush-dream-coord-set.png", note: "Made to match" },
  { title: "Fairy Kurti", image: "/images/product-ivory-fairy-sleeve-kurti.png", note: "Soft ethnic charm" },
  { title: "Skirts & Bottoms", image: "/images/product-cocoa-satin-midi-skirt.png", note: "Easy graceful movement" },
  { title: "Tops", image: "/images/product-pearl-bow-crop-top.png", note: "Pretty details" },
  { title: "Accessories", image: "/images/product-pink-cloud-top.png", note: "Finishing touches" },
];

export const policyCopy = {
  shipping: {
    title: "Shipping Policy",
    description:
      "Akanksha Label offers a boutique shipping experience for customers across India. This placeholder policy is ready to connect with your real courier rules.",
    sections: [
      "Free shipping is available on prepaid orders above ₹1999.",
      "Orders are usually packed within 24-48 working hours.",
      "Delivery timelines depend on the destination pincode and courier partner.",
      "Tracking details will be shared after dispatch when backend notifications are connected.",
    ],
  },
  returns: {
    title: "Refund & Return Policy",
    description:
      "We want every Akanksha Label order to feel special. This mock return policy can be replaced with your final operational terms.",
    sections: [
      "Unused items with tags intact may be eligible for return or exchange.",
      "Return requests should be raised within the configured return window.",
      "Refunds can be routed to the original payment method or store credit later.",
      "Final sale, intimate, or customized products can be excluded from returns.",
    ],
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "Your privacy matters. This page describes the customer data sections a production ecommerce backend should finalize.",
    sections: [
      "We may collect contact, shipping, order, and account information to process purchases.",
      "Payment details should be handled by secure payment providers, not stored directly in this frontend.",
      "Newsletter consent should be optional and revocable.",
      "Analytics, cookies, and marketing tools should be disclosed before launch.",
    ],
  },
  terms: {
    title: "Terms of Service",
    description:
      "These starter terms outline the shopping experience for Akanksha Label and can be reviewed by your legal advisor before launch.",
    sections: [
      "Product colors may vary slightly because of screen settings and lighting.",
      "Prices, offers, and availability can change without prior notice.",
      "Orders may be cancelled in case of stock, payment, or address issues.",
      "Using the website means agreeing to the finalized shopping policies.",
    ],
  },
};
