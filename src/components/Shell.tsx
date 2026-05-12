import { AtSign, Heart, Home as HomeIcon, Instagram, Mail, Menu, MessageCircle, Search, ShoppingCart, Sparkles, Store, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { categoryRoutes } from "../data/products";
import { supportConfig, whatsappLink } from "../data/support";
import { cn } from "../lib/utils";
import { AiChatBot } from "./AiChatBot";
import { SearchModal } from "./SearchAndQuickView";
import { Dialog, DialogContent, DialogTitle, LinkButton } from "./ui";

const shopItems = [{ label: "Shop", href: "/shop" }, { label: "New Arrivals", href: "/new-arrivals" }, ...Object.entries(categoryRoutes).map(([label, href]) => ({ label, href }))];
const drawerItems = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Track Order", href: "/track-order" },
];

const profileItems = [
  { label: "Track Order", href: "/track-order" },
  { label: "FAQ", href: "/faq" },
  { label: "Subscribe", href: "/subscribe" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const announcementItems = [
  "Free shipping on prepaid orders above Rs. 1999",
  "COD placeholder available at checkout",
  "Track every order in seconds",
  "Ask Akanksha AI for size and styling help",
  "Join the Akanksha Label Club for early drops",
];

export function Shell() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, wishlistCount, isAuthenticated, customer } = useStore();

  return (
    <div className="min-h-screen bg-ivory text-espresso">
      <header className="sticky top-0 z-40 border-b border-espresso/10 bg-ivory/88 backdrop-blur-xl">
        <div className="overflow-hidden bg-espresso py-[0.43rem] text-xs font-semibold text-ivory sm:text-[13px]" aria-label="Akanksha Label offers and updates">
          <span className="sr-only">{announcementItems.join(". ")}</span>
          <div className="announcement-marquee flex w-max items-center gap-8 px-4" aria-hidden="true">
            {[...announcementItems, ...announcementItems].map((item, index) => (
              <span key={`${item}-${index}`} className="flex shrink-0 items-center gap-2">
                <Sparkles className="h-4 w-4 text-champagne" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-1 lg:px-8">
          <button
            type="button"
            aria-label="Open mobile menu"
            className="rounded-full p-1 text-espresso hover:bg-blush lg:hidden"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-[18px] w-[18px]" />
          </button>
          <Link to="/" className="max-w-[58vw] shrink-0 truncate text-center font-serif text-lg font-bold leading-7 tracking-wide text-espresso sm:text-xl">
            Akanksha Label
          </Link>
          <nav className="hidden items-center gap-2 rounded-full border border-espresso/10 bg-white/55 p-0.5 shadow-sm lg:flex" aria-label="Primary navigation">
            <HeaderLink to="/">Home</HeaderLink>
            <div className="group relative">
              <button className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold text-espresso/75 transition hover:bg-blush hover:text-espresso">
                <Store className="h-4 w-4" />
                Shop
              </button>
              <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-3 rounded-[1.5rem] border border-white/60 bg-ivory p-3 opacity-0 shadow-boutique transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                {shopItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="block rounded-2xl px-4 py-3 text-sm font-semibold text-espresso/70 transition hover:bg-blush hover:text-espresso"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <HeaderLink to="/wishlist">Wishlist</HeaderLink>
            <div className="group relative">
              <button className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-sm font-semibold text-espresso/75 transition hover:bg-blush hover:text-espresso">
                <UserRound className="h-4 w-4" />
                Profile
              </button>
              <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 translate-y-3 rounded-[1.25rem] border border-white/60 bg-ivory p-2 opacity-0 shadow-boutique transition group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <Link to={isAuthenticated ? "/account" : "/login"} className="block rounded-2xl px-3 py-2 text-sm font-semibold text-espresso/70 transition hover:bg-blush hover:text-espresso">
                  {isAuthenticated ? "My Account" : "Login / Sign up"}
                </Link>
                {profileItems.map((item) => (
                  <Link key={item.href} to={item.href} className="block rounded-2xl px-3 py-2 text-sm font-semibold text-espresso/70 transition hover:bg-blush hover:text-espresso">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="hidden rounded-full border border-espresso/10 px-3 py-1 text-xs font-semibold text-espresso/65 md:inline-flex">
              India | INR ₹
            </span>
            <IconButton label="Search" onClick={() => setSearchOpen(true)}>
              <Search className="h-[18px] w-[18px]" />
            </IconButton>
            <IconLink label="Cart" to="/cart" count={cartCount}>
              <ShoppingCart className="h-[18px] w-[18px]" />
            </IconLink>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <Footer />
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
      <Dialog open={menuOpen} onOpenChange={setMenuOpen}>
        <DialogContent className="left-0 right-auto top-0 h-dvh max-h-dvh w-[min(88vw,420px)] translate-x-0 translate-y-0 rounded-none rounded-r-[2rem] p-6">
          <DialogTitle className="font-serif text-3xl">Akanksha Label</DialogTitle>
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full p-2 hover:bg-blush"
            aria-label="Close mobile menu"
            onClick={() => setMenuOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
          {isAuthenticated ? (
            <Link
              to="/account"
              onClick={() => setMenuOpen(false)}
              className="mt-6 block rounded-[1.5rem] bg-espresso p-5 text-ivory shadow-soft"
            >
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">Signed in</p>
              <p className="mt-2 font-serif text-3xl font-bold">{customer?.name ?? "My Account"}</p>
              <p className="mt-1 text-sm text-ivory/70">View orders, addresses and profile details</p>
            </Link>
          ) : (
            <div className="mt-6 rounded-[1.5rem] bg-espresso p-5 text-ivory shadow-soft">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">Member Access</p>
              <p className="mt-2 font-serif text-3xl font-bold">Login or Sign up</p>
              <p className="mt-1 text-sm leading-6 text-ivory/70">Track orders, save wishlist pieces and manage your Akanksha Label profile.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full bg-rose px-4 py-3 text-center text-sm font-bold text-espresso transition hover:bg-[#cf9696]"
                >
                  Login
                </Link>
                <Link
                  to="/login?tab=register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-full border border-white/25 px-4 py-3 text-center text-sm font-bold text-ivory transition hover:bg-white/10"
                >
                  Sign up
                </Link>
              </div>
            </div>
          )}
          <div className="mt-7 space-y-2">
            {drawerItems.map((item) => (
              <Link
                key={`${item.href}-${item.label}`}
                to={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-semibold text-espresso/75 hover:bg-blush hover:text-espresso"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cocoa">Contact Us</p>
            <ContactIconLinks className="mt-3" size="large" onNavigate={() => setMenuOpen(false)} />
          </div>
          <div className="mt-7 border-t border-espresso/10 pt-5">
            <Link to="/about" onClick={() => setMenuOpen(false)} className="font-serif text-2xl font-bold text-espresso">
              Akanksha Label
            </Link>
            <p className="mt-2 text-sm leading-6 text-espresso/65">
              Soft elegance, flattering fits and dreamy everyday details made for confident feminine style.
            </p>
          </div>
        </DialogContent>
      </Dialog>
      <MobileBottomNav isAuthenticated={isAuthenticated} wishlistCount={wishlistCount} />
      <AiChatBot />
    </div>
  );
}

function HeaderLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn("rounded-full px-3.5 py-1 text-sm font-semibold transition hover:bg-blush hover:text-espresso", isActive ? "bg-espresso text-ivory hover:bg-espresso hover:text-ivory" : "text-espresso/70")
      }
    >
      {children}
    </NavLink>
  );
}

function MobileBottomNav({ isAuthenticated, wishlistCount }: { isAuthenticated: boolean; wishlistCount: number }) {
  const items = [
    { label: "Home", href: "/", icon: <HomeIcon className="h-4 w-4" /> },
    { label: "Shop", href: "/shop", icon: <Store className="h-4 w-4" /> },
    { label: "Wishlist", href: "/wishlist", icon: <Heart className="h-4 w-4" />, count: wishlistCount },
    { label: "Profile", href: isAuthenticated ? "/account" : "/login", icon: <UserRound className="h-4 w-4" /> },
  ];

  return (
    <nav className="fixed inset-x-3 bottom-3 z-40 grid grid-cols-4 rounded-[1.05rem] border border-white/70 bg-ivory/92 p-1 shadow-boutique backdrop-blur-xl lg:hidden" aria-label="Mobile primary navigation">
      {items.map((item) => (
        <NavLink
          key={item.label}
          to={item.href}
          className={({ isActive }) =>
            cn("relative flex min-h-10 flex-col items-center justify-center gap-0.5 rounded-[0.85rem] text-[10px] font-bold transition", isActive ? "bg-espresso text-ivory" : "text-espresso/62 hover:bg-blush hover:text-espresso")
          }
        >
          {item.icon}
          <span>{item.label}</span>
          {item.count ? <span className="absolute right-2 top-0.5 rounded-full bg-rose px-1 text-[9px] text-espresso">{item.count}</span> : null}
        </NavLink>
      ))}
    </nav>
  );
}

function IconButton({ label, children, onClick }: { label: string; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" aria-label={label} className="relative rounded-full p-1 text-espresso transition hover:bg-blush" onClick={onClick}>
      {children}
    </button>
  );
}

function IconLink({ label, to, count, children }: { label: string; to: string; count?: number; children: React.ReactNode }) {
  return (
    <Link to={to} aria-label={label} className="relative rounded-full p-1 text-espresso transition hover:bg-blush">
      {children}
      {count ? (
        <span className="absolute -right-0.5 -top-0.5 min-w-5 rounded-full bg-rose px-1.5 text-center text-[11px] font-bold text-espresso">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

function Footer() {
  return (
    <footer className="mt-8 border-t border-espresso/10 bg-petal">
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-x-4 gap-y-5 px-4 py-5 lg:max-w-4xl lg:gap-x-8">
        <FooterColumn title="Shop" links={[
          ["New Arrivals", "/new-arrivals"],
          ["Dresses", "/dresses"],
          ["Tops", "/tops"],
          ["Co-ords", "/co-ord-sets"],
          ["Fairy Kurtis", "/fairy-kurti"],
        ]} />
        <FooterColumn title="Help" links={[
          ["Contact", "/contact"],
          ["Track Order", "/track-order"],
          ["Shipping", "/shipping-policy"],
          ["Returns", "/refund-return-policy"],
          ["FAQ", "/faq"],
        ]} />
        <FooterColumn title="Policies" links={[
          ["Privacy", "/privacy-policy"],
          ["Refund", "/refund-return-policy"],
          ["Terms", "/terms"],
        ]} />
      </div>
      <div className="border-t border-espresso/10 px-4 py-3 text-center text-xs text-espresso/55">
        © 2026 Akanksha Label. Boutique ecommerce frontend ready for backend integration.
      </div>
    </footer>
  );
}

function ContactIconLinks({ className, onNavigate, size = "default" }: { className?: string; onNavigate?: () => void; size?: "default" | "large" }) {
  const whatsappHref = whatsappLink();
  const instagramHandle = supportConfig.instagram.replace("@", "");
  const threadsHandle = supportConfig.threads.replace("@", "");
  const iconClassName = size === "large" ? "h-5 w-5" : "h-4 w-4";
  const linkClassName =
    size === "large"
      ? "h-12 w-12 border-espresso/14 bg-white/80 shadow-soft"
      : "h-8 w-8 border-espresso/12 bg-white/65";
  const channels = [
    { label: "Email", title: supportConfig.supportEmail, href: `mailto:${supportConfig.supportEmail}`, icon: <Mail className={iconClassName} />, external: false },
    { label: "Instagram", title: supportConfig.instagram, href: `https://www.instagram.com/${instagramHandle}`, icon: <Instagram className={iconClassName} />, external: true },
    { label: "WhatsApp", title: "Akanksha Label WhatsApp", href: whatsappHref, icon: <MessageCircle className={iconClassName} />, external: true },
    { label: "Threads", title: supportConfig.threads, href: `https://www.threads.net/@${threadsHandle}`, icon: <AtSign className={iconClassName} />, external: true },
  ];

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {channels.map((channel) =>
        channel.external || channel.href.startsWith("mailto:") ? (
          <a
            key={channel.label}
            href={channel.href}
            target={channel.external ? "_blank" : undefined}
            rel={channel.external ? "noreferrer" : undefined}
            onClick={onNavigate}
            aria-label={channel.label}
            title={channel.title}
            className={cn("inline-flex items-center justify-center rounded-full border text-espresso transition hover:-translate-y-0.5 hover:border-champagne hover:bg-white", linkClassName)}
          >
            {channel.icon}
          </a>
        ) : (
          <Link
            key={channel.label}
            to={channel.href}
            onClick={onNavigate}
            aria-label={channel.label}
            title={channel.title}
            className={cn("inline-flex items-center justify-center rounded-full border text-espresso transition hover:-translate-y-0.5 hover:border-champagne hover:bg-white", linkClassName)}
          >
            {channel.icon}
          </Link>
        ),
      )}
    </div>
  );
}

function FooterColumn({ title, links }: { title: string; links: Array<[string, string]> }) {
  return (
    <div>
      <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-espresso/55">{title}</h2>
      <div className="mt-2 space-y-1.5">
        {links.map(([label, href]) => (
          <Link key={href} to={href} className="block text-[11px] font-medium leading-5 text-espresso/65 transition hover:text-espresso sm:text-xs">
            {label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function PageHero({
  title,
  eyebrow,
  description,
  image,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  image?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-blush">
      {image ? <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" loading="lazy" /> : null}
      <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/90 to-ivory/45" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:px-8 lg:py-16">
        {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoa">{eyebrow}</p> : null}
        <h1 className="fluid-page-title mt-3 font-serif font-bold">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-espresso/70 sm:text-base sm:leading-8">{description}</p>
      </div>
    </section>
  );
}

export function SectionHeader({ eyebrow, title, text, action }: { eyebrow?: string; title: string; text?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <div>
        {eyebrow ? <p className="mb-2 text-xs font-bold uppercase tracking-[0.28em] text-cocoa">{eyebrow}</p> : null}
        <h2 className="fluid-section-title font-serif font-bold">{title}</h2>
        {text ? <p className="mt-3 max-w-2xl text-sm leading-7 text-espresso/65">{text}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export { LinkButton };
