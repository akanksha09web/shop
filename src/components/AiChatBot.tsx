import {
  ArrowRight,
  Bot,
  MessageCircle,
  Send,
  X,
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { faqItems, policyCopy } from "../data/content";
import { products } from "../data/products";
import { supportConfig, whatsappLink } from "../data/support";
import { formatPrice } from "../lib/utils";
import type { Product } from "../types";
import { Button, Input } from "./ui";

type ChatRole = "assistant" | "customer";

interface ChatMessage {
  id: number;
  role: ChatRole;
  text: string;
  products?: Product[];
  cta?: {
    label: string;
    href: string;
  };
}

const starterPrompts = [
  "Help me choose a dress",
  "Where is my order?",
  "What is your WhatsApp number?",
  "Shipping and returns",
  "Suggest best sellers",
  "Do you accept COD?",
];

export function AiChatBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: "Hi, I am Akanksha Assist. Tell me what you need: size help, outfit ideas, delivery, returns, tracking or WhatsApp support.",
    },
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickProducts = useMemo(() => products.filter((product) => product.isBestSeller).slice(0, 3), []);

  useEffect(() => {
    if (open) {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, open, typing]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const askBot = (question: string) => {
    const cleanQuestion = question.trim();
    if (!cleanQuestion) return;
    const customerMessage: ChatMessage = {
      id: Date.now(),
      role: "customer",
      text: cleanQuestion,
    };
    setMessages((current) => [...current, customerMessage]);
    setInput("");
    setTyping(true);

    window.setTimeout(() => {
      setMessages((current) => [...current, makeReply(cleanQuestion, quickProducts)]);
      setTyping(false);
    }, 520);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    askBot(input);
  };

  if (!open) {
    return (
      <button
        type="button"
        aria-label="Open Akanksha Label AI chat"
        className="fixed bottom-20 right-4 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-espresso px-3.5 text-ivory shadow-boutique transition duration-300 hover:-translate-y-1 hover:bg-cocoa focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne sm:bottom-24 sm:right-5 sm:h-14 sm:px-4 lg:bottom-5"
        onClick={() => setOpen(true)}
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden text-sm font-bold sm:inline">AI Help</span>
      </button>
    );
  }

  return (
    <section
      aria-label="Akanksha Label AI chat assistant"
      className="fixed bottom-20 right-2 z-50 max-h-[calc(100svh-5.75rem)] w-[min(calc(100vw-1rem),390px)] overflow-hidden rounded-[1.25rem] border border-espresso/10 bg-white shadow-boutique sm:bottom-24 sm:right-3 sm:rounded-[1.45rem] lg:bottom-5 lg:right-5"
    >
      <div className="flex items-center justify-between border-b border-espresso/10 bg-ivory px-4 py-3 text-espresso">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-espresso text-ivory shadow-sm">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-serif text-lg font-bold leading-tight">Akanksha Assist</h2>
            <p className="flex items-center gap-1.5 text-xs text-espresso/58">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4f9d69]" />
              Online for styling, orders and sizing
            </p>
          </div>
        </div>
        <button
          type="button"
          className="rounded-full p-2 text-espresso/65 transition hover:bg-rose/20 hover:text-espresso"
          aria-label="Close chat"
          onClick={() => setOpen(false)}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="bg-petal/55 px-4 py-3">
        <p className="text-xs leading-5 text-espresso/62">Ask about size, delivery, returns, order tracking, product suggestions or WhatsApp support.</p>
      </div>

      <div ref={scrollRef} className="max-h-[40svh] space-y-4 overflow-y-auto bg-[#fffaf7] px-4 py-4 sm:max-h-[48vh]">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {typing ? (
          <div className="flex items-center gap-2 text-sm text-espresso/55">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush">
              <Bot className="h-4 w-4" />
            </span>
            Typing...
          </div>
        ) : null}
      </div>

      <div className="border-t border-espresso/10 bg-ivory px-4 py-3">
        <div className="mb-3 grid grid-cols-2 gap-2">
          {starterPrompts.slice(0, 4).map((prompt) => (
            <button
              key={prompt}
              type="button"
              className="rounded-xl border border-espresso/10 bg-white px-3 py-2 text-left text-[11px] font-semibold leading-4 text-espresso/70 transition hover:border-rose hover:bg-blush/45 hover:text-espresso"
              onClick={() => askBot(prompt)}
            >
              {prompt}
            </button>
          ))}
        </div>
        <form onSubmit={submit} className="flex gap-2">
          <label htmlFor="akanksha-ai-question" className="sr-only">
            Ask Akanksha Label AI
          </label>
          <Input
            id="akanksha-ai-question"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about size, delivery, returns..."
            className="bg-white"
          />
          <Button type="submit" size="icon" aria-label="Send message" className="shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isCustomer = message.role === "customer";
  return (
    <article className={`flex items-end gap-2 ${isCustomer ? "justify-end" : "justify-start"}`}>
      {!isCustomer ? (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blush text-cocoa">
          <Bot className="h-4 w-4" />
        </span>
      ) : null}
      <div className={`max-w-[84%] rounded-[1.2rem] px-4 py-3 text-sm leading-6 ${isCustomer ? "bg-espresso text-ivory" : "border border-espresso/10 bg-white text-espresso shadow-sm"}`}>
        <p>{message.text}</p>
        {message.products?.length ? (
          <div className="mt-3 space-y-2">
            {message.products.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                className="grid grid-cols-[48px_1fr] gap-3 rounded-2xl bg-petal p-2 text-espresso transition hover:bg-blush"
              >
                <img src={product.images[0]} alt={product.name} className="h-12 w-12 rounded-xl object-cover" loading="lazy" />
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{product.name}</span>
                  <span className="text-xs text-espresso/60">{formatPrice(product.price)}</span>
                </span>
              </Link>
            ))}
          </div>
        ) : null}
        {message.cta ? (
          <Link to={message.cta.href} className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-cocoa underline-offset-4 hover:underline">
            {message.cta.label}
            <ArrowRight className="h-3 w-3" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}

function makeReply(question: string, bestSellers: Product[]): ChatMessage {
  const query = question.toLowerCase();
  const matchedProducts = products
    .filter((product) =>
      [product.name, product.category, product.description, ...product.colors, ...product.sizes]
        .join(" ")
        .toLowerCase()
        .includes(query),
    )
    .slice(0, 3);
  const productsByKeyword = findProductsByKeyword(query);

  if (hasAny(query, ["whatsapp", "whats app", "phone", "call", "human", "agent", "contact"])) {
    const link = whatsappLink();
    if (link) {
      return reply(
        `Yes. You can WhatsApp Akanksha Label at ${supportConfig.whatsappDisplay}. I can also help here with sizing, order tracking, products, returns and payment questions.`,
        [],
        { label: "Open WhatsApp", href: link },
      );
    }
    return reply(
      `WhatsApp support is being updated. For now, please email ${supportConfig.supportEmail} or use the contact page and the team will help you with sizing, orders and delivery.`,
      [],
      { label: "Contact page", href: "/contact" },
    );
  }

  if (hasAny(query, ["ship", "delivery", "deliver", "free shipping", "how long"])) {
    return reply(
      "We ship across India. Most prepaid orders are packed within 24-48 working hours and delivered in 3-7 working days. Prepaid orders above Rs. 1999 get free shipping.",
      [],
      { label: "Shipping policy", href: "/shipping-policy" },
    );
  }

  if (hasAny(query, ["track", "order status", "where is my order", "awb", "tracking"])) {
    return reply(
      "You can track an order with your order ID, phone number or email. The current site has a mock timeline: Order Placed, Packed, Shipped, Out for Delivery and Delivered.",
      [],
      { label: "Track order", href: "/track-order" },
    );
  }

  if (hasAny(query, ["return", "refund", "exchange", "replace"])) {
    return reply(
      `${policyCopy.returns.sections[0]} ${policyCopy.returns.sections[1]} Keep the item unused with tags intact for the smoothest exchange or return experience.`,
      [],
      { label: "Return policy", href: "/refund-return-policy" },
    );
  }

  if (hasAny(query, ["size", "fit", "xs", "small", "medium", "large", "xl", "xxl"])) {
    return reply(
      "Choose your usual size for most Akanksha Label pieces. For fitted corset, satin or structured styles, size up if you prefer extra comfort. Every product page includes a size guide and fit notes.",
      productsByKeyword.length ? productsByKeyword : bestSellers,
    );
  }

  if (hasAny(query, ["payment", "upi", "cod", "cash", "card", "wallet", "net banking"])) {
    return reply(
      "The checkout placeholder supports UPI, Card and COD options. When you connect a payment gateway, it can support UPI, cards, net banking, wallets and COD rules.",
      [],
      { label: "Checkout", href: "/checkout" },
    );
  }

  if (hasAny(query, ["dress", "dresses", "birthday", "party", "evening"])) {
    return reply(
      "For a romantic dress moment, I would start with Rose Muse Corset Dress, Champagne Evening Dress or Fairy Frill Dress. They feel polished, feminine and photo-ready.",
      products.filter((product) => product.category === "Dresses").slice(0, 3),
      { label: "Shop dresses", href: "/dresses" },
    );
  }

  if (hasAny(query, ["kurti", "ethnic", "fairy"])) {
    return reply(
      "For soft ethnic styling, the Fairy Kurti edit is the best place to start. Ivory Fairy Sleeve Kurti and Vanilla Lace Kurti are made for dreamy everyday elegance.",
      products.filter((product) => product.category === "Fairy Kurti").slice(0, 3),
      { label: "Shop fairy kurtis", href: "/fairy-kurti" },
    );
  }

  if (hasAny(query, ["coord", "co-ord", "co ord", "set", "matching"])) {
    return reply(
      "Co-ord sets are perfect when you want a complete look with very little effort. Blush Dream Co-ord Set is soft and feminine, while Brown Muse Co-ord Set feels warm and elevated.",
      products.filter((product) => product.category === "Co-ord Sets").slice(0, 3),
      { label: "Shop co-ords", href: "/co-ord-sets" },
    );
  }

  if (hasAny(query, ["top", "crop", "shirt", "blouse"])) {
    return reply(
      "For tops, Pearl Bow Crop Top is sweet and polished, Pink Cloud Top is soft for everyday styling, and Rose Picnic Corset Top gives a more dressed-up shape.",
      products.filter((product) => product.category === "Tops").slice(0, 3),
      { label: "Shop tops", href: "/tops" },
    );
  }

  if (hasAny(query, ["skirt", "bottom", "trouser", "pants"])) {
    return reply(
      "For bottoms, Cocoa Satin Midi Skirt is elegant and flowy, Mocha Wrap Skirt is easy to style, and Cocoa Pleated Trousers add a modern boutique finish.",
      products.filter((product) => product.category === "Skirts & Bottoms").slice(0, 3),
      { label: "Shop skirts and bottoms", href: "/skirts-bottoms" },
    );
  }

  if (hasAny(query, ["accessory", "accessories", "bow", "choker", "scrunchie"])) {
    return reply(
      "Accessories complete the Akanksha Label mood. Try the Satin Ribbon Hair Bow, Champagne Pearl Choker or Ivory Organza Scrunchie Set for soft finishing details.",
      products.filter((product) => product.category === "Accessories").slice(0, 3),
      { label: "Shop accessories", href: "/accessories" },
    );
  }

  if (hasAny(query, ["best", "bestseller", "popular", "recommend", "suggest", "new arrival", "new"])) {
    return reply(
      "Here are the pieces I would recommend first: soft best sellers, new arrivals and easy styling favorites from Akanksha Label.",
      hasAny(query, ["new", "arrival"]) ? products.filter((product) => product.isNew).slice(0, 3) : bestSellers,
      { label: hasAny(query, ["new", "arrival"]) ? "Shop new arrivals" : "Shop best sellers", href: "/new-arrivals" },
    );
  }

  if (hasAny(query, ["fabric", "care", "wash", "material"])) {
    return reply(
      "Most pieces use premium blended fabrics with a soft drape. Hand wash gently in cold water, dry in shade and steam lightly. You will also find fabric and care notes on every product page.",
      bestSellers,
    );
  }

  if (matchedProducts.length) {
    return reply("I found a few Akanksha Label pieces that match your question. You can open any product for price, size, color, delivery and reviews.", matchedProducts);
  }

  const faqMatch = faqItems.find((item) => hasAny(query, item.question.toLowerCase().split(" ").filter((word) => word.length > 4)));
  if (faqMatch) {
    return reply(faqMatch.answer, [], { label: "Read FAQ", href: "/faq" });
  }

  return reply(
    `I can help with products, sizing, shipping, returns, order tracking, payment options and styling. You can also ask for WhatsApp support or email ${supportConfig.supportEmail}.`,
    bestSellers,
  );
}

function reply(text: string, productsToShow: Product[] = [], cta?: ChatMessage["cta"]): ChatMessage {
  return {
    id: Date.now() + Math.floor(Math.random() * 1000),
    role: "assistant",
    text,
    products: productsToShow,
    cta,
  };
}

function hasAny(query: string, terms: string[]) {
  return terms.some((term) => query.includes(term));
}

function findProductsByKeyword(query: string) {
  const keywords = query.split(/\s+/).filter((word) => word.length > 2);
  return products
    .filter((product) => {
      const haystack = [product.name, product.category, product.description, ...product.colors].join(" ").toLowerCase();
      return keywords.some((word) => haystack.includes(word));
    })
    .slice(0, 3);
}
