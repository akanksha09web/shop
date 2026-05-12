import {
  ArrowRight,
  CheckCircle2,
  Heart,
  Mail,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Sparkles,
  Star,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type React from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { PageHero, SectionHeader } from "./components/Shell";
import { ProductCard, ProductSkeleton } from "./components/ProductCard";
import { ChoiceGroup, QuickViewModal } from "./components/SearchAndQuickView";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
} from "./components/ui";
import { useStore } from "./context/StoreContext";
import { faqItems, policyCopy, reviews } from "./data/content";
import { categories, products } from "./data/products";
import { cn, formatPrice } from "./lib/utils";
import type { Category, Product, SortOption } from "./types";

const sortOptions: SortOption[] = ["Featured", "Newest", "Price low to high", "Price high to low", "Bestselling"];
const sizeOptions = ["XS", "S", "M", "L", "XL", "XXL"];
const shopCollectionCards: Array<{ label: string; categories: Category[]; image: string }> = [
  { label: "Dresses", categories: ["Dresses"], image: "/images/product-rose-muse-corset-dress.png" },
  { label: "90s Outfits", categories: ["Tops", "Co-ord Sets"], image: "/images/product-brown-muse-coord-set.png" },
  { label: "Skirts & Fairy Kurti", categories: ["Skirts & Bottoms", "Fairy Kurti"], image: "/images/product-ivory-fairy-sleeve-kurti.png" },
];

export function SEO({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = `${title} | Akanksha Label`;
    const meta = document.querySelector("meta[name='description']");
    meta?.setAttribute("content", description);
  }, [title, description]);
  return null;
}

export function HomePage() {
  const [quickView, setQuickView] = useState<Product | null>(null);
  const dressProducts = products.filter((product) => product.category === "Dresses");

  return (
    <>
      <SEO
        title="Premium Women's Clothing"
        description="Shop Akanksha Label for dreamy dresses, fairy kurtis, co-ord sets, tops, skirts, accessories, wishlist, cart, and order tracking."
      />
      <section className="home-hero relative overflow-hidden">
        <div className="hero-video-frame" aria-hidden="true">
          <img
            src="/images/akanksha-hero.png"
            alt=""
            className="hero-video-image"
            loading="eager"
          />
          <div className="hero-video-silk" />
          <div className="hero-video-light" />
          <div className="hero-video-film" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/12 to-transparent" />
        <div className="home-hero-content relative z-10 mx-auto flex max-w-7xl items-end px-4 pb-12 pt-24 sm:pb-16 lg:px-8 lg:pb-20">
          <div className="max-w-3xl animate-fade-up text-ivory">
            <h1 className="hero-display font-serif font-bold">Your Style, Your Label.</h1>
            <p className="hero-copy mt-4 max-w-xl text-ivory/88 sm:mt-5">
              Romantic, feminine and effortless outfits designed for everyday beauty.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14 lg:px-8 lg:py-16">
        <SectionHeader
          eyebrow="New Launch"
          title="New Launch 01"
          text="Our newest dreamy pieces, made for soft everyday elegance."
        />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-10 sm:pb-14 lg:px-8 lg:pb-16">
        <SectionHeader
          eyebrow="Dress Edit"
          title="More Dresses to Love"
          text="Romantic minis, soft florals and evening silhouettes for every mood."
          action={
            <Link to="/dresses">
              <Button variant="outline">Shop Dresses</Button>
            </Link>
          }
        />
        <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-7">
          {dressProducts.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
          ))}
        </div>
      </section>

      <section className="bg-blush py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeader
            eyebrow="Best Sellers"
            title="Loved Pieces"
            text="The most-wished, most-carted Akanksha Label favorites."
            action={
              <Link to="/new-arrivals">
                <Button variant="outline">View All</Button>
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
            {products
              .filter((product) => product.isBestSeller)
              .slice(0, 8)
              .map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
              ))}
          </div>
        </div>
      </section>

      <QuickViewModal product={quickView} onOpenChange={(open) => !open && setQuickView(null)} />
    </>
  );
}

export function ListingPage({ title, category, newOnly = false }: { title: string; category?: Category; newOnly?: boolean }) {
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">(category ?? "All");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [price, setPrice] = useState(3000);
  const [sort, setSort] = useState<SortOption>("Featured");
  const [loading, setLoading] = useState(true);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCollection, setSelectedCollection] = useState<string>("All");
  const isShopPage = title === "Shop" && !category && !newOnly;
  const activeCollection = isShopPage ? shopCollectionCards.find((item) => item.label === selectedCollection) : undefined;
  const pageDescription = isShopPage
    ? "Browse all Akanksha Label pieces and use filters to find your perfect fit."
    : "A curated product grid with filters, sorting, quick view, wishlist and cart interactions.";

  useEffect(() => {
    setSelectedCategory(category ?? "All");
    setSelectedCollection("All");
    setLoading(true);
    const timer = window.setTimeout(() => setLoading(false), 280);
    return () => window.clearTimeout(timer);
  }, [category, newOnly]);

  const colorOptions = useMemo(() => Array.from(new Set(products.flatMap((product) => product.colors))).sort(), []);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (newOnly && !product.isNew) return false;
      if (activeCollection && !activeCollection.categories.includes(product.category)) return false;
      if (selectedCategory !== "All" && product.category !== selectedCategory) return false;
      if (product.price > price) return false;
      if (selectedSizes.length && !selectedSizes.some((size) => product.sizes.includes(size))) return false;
      if (selectedColors.length && !selectedColors.some((color) => product.colors.includes(color))) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "Price low to high") return a.price - b.price;
      if (sort === "Price high to low") return b.price - a.price;
      if (sort === "Newest") return Number(b.isNew) - Number(a.isNew);
      if (sort === "Bestselling") return Number(b.isBestSeller) - Number(a.isBestSeller);
      return Number(b.isBestSeller) + Number(b.isNew) - (Number(a.isBestSeller) + Number(a.isNew));
    });
  }, [activeCollection, newOnly, price, selectedCategory, selectedColors, selectedSizes, sort]);

  const toggle = (value: string, values: string[], setter: (values: string[]) => void) => {
    setter(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  };

  const resetFilters = () => {
    setSelectedCategory(category ?? "All");
    setSelectedCollection("All");
    setSelectedSizes([]);
    setSelectedColors([]);
    setPrice(3000);
  };

  const chooseCollection = (label: string) => {
    setSelectedCollection(selectedCollection === label ? "All" : label);
    setSelectedCategory("All");
  };

  return (
    <>
      <SEO
        title={title}
        description={`Shop ${title.toLowerCase()} at Akanksha Label with filters for category, price, size, color, sorting, wishlist and cart.`}
      />
      {isShopPage ? (
        <ShopCollections activeCollection={selectedCollection} onSelect={chooseCollection} />
      ) : (
        <PageHero
          title={title}
          eyebrow="Shop"
          description={pageDescription}
          image={(category && products.find((product) => product.category === category)?.images[0]) || "/images/akanksha-hero.png"}
        />
      )}
      <Dialog open={filterOpen} onOpenChange={setFilterOpen}>
        <DialogContent className="w-[min(calc(100vw-2rem),640px)] p-5 sm:p-6">
          <DialogTitle className="font-serif text-4xl">Filters</DialogTitle>
          <DialogDescription className="mt-2 text-sm leading-6 text-espresso/65">
            Choose category, price, size and color to refine your Akanksha Label edit.
          </DialogDescription>
          <div className="mt-6 space-y-6">
            <FilterBlock title="Category">
              <div className="flex flex-wrap gap-2">
                {(["All", ...categories] as Array<Category | "All">).map((item) => (
                  <FilterPill
                    key={item}
                    active={selectedCategory === item}
                    onClick={() => {
                      setSelectedCategory(item);
                      setSelectedCollection("All");
                    }}
                  >
                    {item}
                  </FilterPill>
                ))}
              </div>
            </FilterBlock>
            <FilterBlock title={`Price up to ${formatPrice(price)}`}>
              <input
                aria-label="Price filter"
                type="range"
                min="500"
                max="3000"
                step="100"
                value={price}
                onChange={(event) => setPrice(Number(event.target.value))}
                className="w-full accent-rose"
              />
            </FilterBlock>
            <FilterBlock title="Size">
              <div className="flex flex-wrap gap-2">
                {sizeOptions.map((size) => (
                  <FilterPill key={size} active={selectedSizes.includes(size)} onClick={() => toggle(size, selectedSizes, setSelectedSizes)}>
                    {size}
                  </FilterPill>
                ))}
              </div>
            </FilterBlock>
            <FilterBlock title="Color">
              <div className="flex flex-wrap gap-2">
                {colorOptions.map((color) => (
                  <FilterPill key={color} active={selectedColors.includes(color)} onClick={() => toggle(color, selectedColors, setSelectedColors)}>
                    {color}
                  </FilterPill>
                ))}
              </div>
            </FilterBlock>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button type="button" variant="outline" onClick={resetFilters}>
              Reset all
            </Button>
            <Button type="button" onClick={() => setFilterOpen(false)}>
              Show {filteredProducts.length} products
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-10">
        <div>
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <div>
                {isShopPage ? <h2 className="font-serif text-3xl font-bold">{activeCollection?.label ?? "Mixed Picks"}</h2> : null}
                <p className="text-sm font-semibold text-espresso/60">{loading ? "Loading edit..." : `${filteredProducts.length} products`}</p>
              </div>
              <Button type="button" size="sm" variant="outline" onClick={() => setFilterOpen(true)} aria-label="Open product filters" className="h-8 px-3 text-xs">
                <SlidersHorizontal className="h-4 w-4" />
                Filter
              </Button>
            </div>
            <Select value={sort} onValueChange={(value) => setSort(value as SortOption)}>
              <SelectTrigger aria-label="Sort products">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, index) => (
                <ProductSkeleton key={index} />
              ))}
            </div>
          ) : filteredProducts.length ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 lg:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onQuickView={setQuickView} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Search className="h-8 w-8" />}
              title="No products found"
              text="Try clearing filters or choosing a softer price range."
              action={<Button onClick={() => setPrice(3000)}>Reset filters</Button>}
            />
          )}
        </div>
      </section>
      <QuickViewModal product={quickView} onOpenChange={(open) => !open && setQuickView(null)} />
    </>
  );
}

function ShopCollections({ activeCollection, onSelect }: { activeCollection: string; onSelect: (label: string) => void }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-10">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-display text-5xl font-bold leading-none tracking-wide text-espresso sm:text-6xl">
          Collections
        </h1>
        {activeCollection !== "All" ? (
          <button type="button" className="text-xs font-bold uppercase tracking-[0.18em] text-cocoa" onClick={() => onSelect(activeCollection)}>
            Show all
          </button>
        ) : null}
      </div>
      <div className="mt-7">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5">
          {shopCollectionCards.map((collection) => {
            const active = activeCollection === collection.label;
            return (
              <button
                type="button"
                key={collection.label}
                onClick={() => onSelect(collection.label)}
                className="group min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
                aria-pressed={active}
              >
                <span className={cn("block overflow-hidden rounded-[1.1rem] border bg-blush transition", active ? "border-espresso shadow-boutique" : "border-transparent hover:border-rose/45")}>
                  <img
                    src={collection.image}
                    alt={`${collection.label} collection by Akanksha Label`}
                    className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </span>
                <span className="mt-2 inline-flex min-w-0 items-center gap-1 font-display text-base font-bold leading-tight text-espresso min-[420px]:text-xl sm:mt-3 sm:text-3xl">
                  {collection.label}
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = products.find((item) => item.slug === slug);
  const [image, setImage] = useState(0);
  const [size, setSize] = useState(product?.sizes[0] ?? "");
  const [color, setColor] = useState(product?.colors[0] ?? "");
  const [quickView, setQuickView] = useState<Product | null>(null);
  const { addToCart } = useStore();

  useEffect(() => {
    if (product) {
      setImage(0);
      setSize(product.sizes[0]);
      setColor(product.colors[0]);
    }
  }, [product]);

  if (!product) {
    return <NotFoundPage />;
  }

  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);

  return (
    <>
      <SEO title={product.name} description={`${product.name} by Akanksha Label. Select size, color, reviews, delivery and related products.`} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="grid gap-4 lg:grid-cols-[90px_1fr]">
          <div className="order-3 flex gap-3 overflow-x-auto lg:order-1 lg:flex-col lg:overflow-visible">
            {product.images.map((src, index) => (
              <button
                key={`${src}-${index}`}
                type="button"
                className={cn("h-20 w-20 shrink-0 overflow-hidden rounded-2xl border", image === index ? "border-espresso" : "border-transparent")}
                onClick={() => setImage(index)}
                aria-label={`View image ${index + 1} for ${product.name}`}
              >
                <img src={src} alt={`${product.name} thumbnail ${index + 1}`} className="h-full w-full object-cover" loading="lazy" />
              </button>
            ))}
          </div>
          <div className="order-1 overflow-hidden rounded-[2rem] bg-blush shadow-boutique lg:order-2">
            <img src={product.images[image]} alt={product.name} className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105" />
          </div>
          <div className="order-2 rounded-[1.5rem] bg-white/75 p-4 shadow-soft lg:order-3 lg:col-start-2">
            <div className="space-y-5">
              <ChoiceGroup label="Size" values={product.sizes} value={size} onChange={setSize} />
              <SizeGuide />
              <ChoiceGroup label="Color" values={product.colors} value={color} onChange={setColor} />
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                <Button className="w-full" onClick={() => addToCart(product, size, color)}>
                  <ShoppingCart className="h-4 w-4" />
                  Add to Cart
                </Button>
                <Link to="/checkout">
                  <Button variant="gold" className="w-full" onClick={() => addToCart(product, size, color)}>
                    Buy Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoa">{product.category}</p>
          <h1 className="fluid-product-title mt-3 font-serif font-bold">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.compareAtPrice ? <span className="text-lg text-espresso/40 line-through">{formatPrice(product.compareAtPrice)}</span> : null}
            {product.isSale ? <Badge className="bg-rose/80">Limited offer</Badge> : null}
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-espresso/65">
            <Star className="h-4 w-4 fill-champagne text-champagne" />
            {product.rating} rating · {product.reviewCount} reviews
          </div>
          <p className="mt-5 leading-8 text-espresso/70">{product.description}</p>
          <div className="mt-7">
            <Accordion type="single" collapsible defaultValue="details">
              <AccordionItem value="details">
                <AccordionTrigger>Product details</AccordionTrigger>
                <AccordionContent>
                  <p><strong>Fabric:</strong> {product.fabric}</p>
                  <p><strong>Fit:</strong> {product.fit}</p>
                  <p><strong>Care:</strong> {product.care}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="delivery">
                <AccordionTrigger>Delivery estimate</AccordionTrigger>
                <AccordionContent>
                  Delivery in 3-7 working days across India. Free prepaid shipping above ₹1999.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="returns">
                <AccordionTrigger>Return & exchange note</AccordionTrigger>
                <AccordionContent>
                  This demo shows the future return policy area. Connect your operational rules before accepting live orders.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <SectionHeader eyebrow="Reviews" title="Customer Reviews" />
        <div className="grid gap-4 md:grid-cols-3">
          {reviews.slice(0, 3).map((review) => (
            <article key={review} className="rounded-[1.5rem] bg-white/65 p-5 shadow-soft">
              <div className="flex gap-1 text-champagne">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-7 text-espresso/70">“{review}”</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <SectionHeader eyebrow="Related Products" title="You May Also Love" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} onQuickView={setQuickView} />
          ))}
        </div>
      </section>
      <QuickViewModal product={quickView} onOpenChange={(open) => !open && setQuickView(null)} />
    </>
  );
}

export function CartPage() {
  const { cart, updateCartQuantity, removeFromCart } = useStore();
  const cartLines = cart
    .map((item) => ({ item, product: products.find((product) => product.id === item.productId) }))
    .filter((line): line is { item: typeof cart[number]; product: Product } => Boolean(line.product));

  return (
    <>
      <SEO title="Cart" description="Review Akanksha Label cart items, quantities, coupons, shipping and checkout placeholder." />
      <PageHero title="Shopping Bag" description="Review your soft favorites before checkout." />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[1fr_380px] lg:px-8">
        {cartLines.length ? (
          <div className="space-y-4">
            {cartLines.map(({ item, product }) => (
              <article key={`${item.productId}-${item.size}-${item.color}`} className="grid gap-4 rounded-[1.5rem] bg-white/65 p-4 shadow-soft sm:grid-cols-[130px_1fr_auto]">
                <img src={product.images[0]} alt={product.name} className="aspect-square rounded-2xl object-cover" loading="lazy" />
                <div>
                  <h2 className="font-serif text-3xl font-bold">{product.name}</h2>
                  <p className="mt-2 text-sm text-espresso/60">Size {item.size} · {item.color}</p>
                  <button className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-cocoa" onClick={() => removeFromCart(product.id, item.size, item.color)}>
                    <X className="h-4 w-4" /> Remove
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <div className="inline-flex items-center rounded-full border border-espresso/12 bg-white/70">
                    <Button size="icon" variant="ghost" aria-label="Decrease quantity" onClick={() => updateCartQuantity(product.id, item.size, item.color, item.quantity - 1)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-10 text-center font-semibold">{item.quantity}</span>
                    <Button size="icon" variant="ghost" aria-label="Increase quantity" onClick={() => updateCartQuantity(product.id, item.size, item.color, item.quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="font-bold">{formatPrice(product.price * item.quantity)}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<ShoppingCart className="h-8 w-8" />}
            title="Your cart is empty"
            text="Start with new arrivals and build a dreamy look."
            action={<Link to="/new-arrivals"><Button>Continue shopping</Button></Link>}
          />
        )}
        <PriceSummary />
      </section>
    </>
  );
}

export function WishlistPage() {
  const { wishlistIds, moveWishlistToCart, removeFromWishlist } = useStore();
  const saved = products.filter((product) => wishlistIds.includes(product.id));

  return (
    <>
      <SEO title="Wishlist" description="View saved Akanksha Label products and move favorites to cart." />
      <PageHero title="Wishlist" description="Your saved soft favorites, ready whenever your mood says yes." />
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        {saved.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {saved.map((product) => (
              <article key={product.id} className="grid grid-cols-[110px_1fr] gap-4 rounded-[1.5rem] bg-white/65 p-4 shadow-soft">
                <img src={product.images[0]} alt={product.name} className="aspect-square rounded-2xl object-cover" loading="lazy" />
                <div>
                  <h2 className="font-serif text-2xl font-bold">{product.name}</h2>
                  <p className="mt-1 text-sm font-semibold">{formatPrice(product.price)}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button size="sm" onClick={() => moveWishlistToCart(product)}>Move to cart</Button>
                    <Button size="sm" variant="outline" onClick={() => removeFromWishlist(product.id)}>Remove</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Heart className="h-8 w-8" />}
            title="No saved pieces yet"
            text="Tap the heart on any product to keep it here."
            action={<Link to="/new-arrivals"><Button>Explore new arrivals</Button></Link>}
          />
        )}
      </section>
    </>
  );
}

export function AuthPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { isAuthenticated, login, register } = useStore();
  const activeAuthTab = searchParams.get("tab") === "register" ? "register" : "login";

  if (isAuthenticated) {
    return <Navigate to="/account" replace />;
  }

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    login(String(data.get("email") || ""), "Akanksha Customer");
    navigate("/account");
  };

  const handleRegister = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    register({
      name: String(data.get("name") || "Akanksha Customer"),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
    });
    navigate("/account");
  };

  return (
    <>
      <SEO title="Login" description="Login or register for your Akanksha Label account, orders, wishlist and addresses." />
      <section className="relative isolate overflow-hidden bg-petal">
        <img src="/images/akanksha-hero.png" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/95 to-ivory/70" />
        <div className="relative mx-auto grid min-h-[calc(100vh-120px)] max-w-7xl items-center gap-10 px-4 py-12 lg:grid-cols-[0.9fr_1fr] lg:px-8">
          <div className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoa">Member Access</p>
            <h1 className="mt-3 font-serif text-[clamp(3rem,7vw,5rem)] font-bold leading-none">Welcome Back</h1>
            <p className="mt-5 max-w-lg text-base leading-8 text-espresso/68">
              Login to view orders, saved pieces, addresses and your Akanksha Label wishlist in one elegant place.
            </p>
            <div className="mt-8 grid max-w-lg gap-3">
              {["Save your favorite outfits", "Track orders faster", "Manage profile and addresses"].map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-full bg-white/60 px-4 py-3 text-sm font-semibold shadow-sm">
                  <CheckCircle2 className="h-5 w-5 text-champagne" />
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="mx-auto w-full max-w-xl rounded-[2rem] border border-white/70 bg-white/72 p-4 shadow-boutique backdrop-blur">
            <div className="rounded-[1.6rem] bg-ivory p-5 sm:p-7">
              <div className="mb-6 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-cocoa">Akanksha Label</p>
                <h1 className="mt-2 font-serif text-[clamp(2.6rem,10vw,3.5rem)] font-bold leading-tight">Login</h1>
                <p className="mt-2 text-sm leading-6 text-espresso/62">Use any email and password in demo mode.</p>
              </div>
              <Tabs
                value={activeAuthTab}
                onValueChange={(value) => {
                  setSearchParams(value === "register" ? { tab: "register" } : {});
                }}
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Login</TabsTrigger>
                  <TabsTrigger value="register">Register</TabsTrigger>
                </TabsList>
                <TabsContent value="login" className="mt-6">
                  <form className="space-y-4" onSubmit={handleLogin}>
                    <Field label="Email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                    <Field label="Password" name="password" type="password" placeholder="Enter password" autoComplete="current-password" />
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <label className="flex items-center gap-2 font-medium text-espresso/65">
                        <input type="checkbox" className="accent-rose" />
                        Remember me
                      </label>
                      <button type="button" className="font-semibold text-cocoa">
                        Forgot password?
                      </button>
                    </div>
                    <Button type="submit" className="w-full">
                      <UserRound className="h-4 w-4" />
                      Login
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        login("customer@akankshalabel.com", "Akanksha Customer");
                        navigate("/account");
                      }}
                    >
                      Demo Login
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="register" className="mt-6">
                  <form className="space-y-4" onSubmit={handleRegister}>
                    <Field label="Full name" name="name" placeholder="Your name" autoComplete="name" />
                    <Field label="Email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
                    <Field label="Phone" name="phone" type="tel" placeholder="+91" autoComplete="tel" />
                    <Field label="Password" name="password" type="password" placeholder="Create password" autoComplete="new-password" />
                    <Button type="submit" className="w-full" variant="rose">
                      Create account
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AccountPage() {
  const navigate = useNavigate();
  const { cartCount, customer, isAuthenticated, logout } = useStore();
  const [activeOrderGroup, setActiveOrderGroup] = useState("Current Order");
  const orderGroups = [
    {
      title: "Current Order",
      icon: <Package className="h-4 w-4" />,
      items: [
        { id: "AK-2026-001", status: "Shipped", note: "Rose Muse Corset Dress", tone: "bg-champagne/25 text-cocoa" },
      ],
    },
    {
      title: "Order History",
      icon: <CheckCircle2 className="h-4 w-4" />,
      items: [
        { id: "AK-2025-084", status: "Delivered", note: "Ivory Fairy Sleeve Kurti", tone: "bg-white/80 text-cocoa" },
        { id: "AK-2025-077", status: "Delivered", note: "Blush Dream Co-ord Set", tone: "bg-white/80 text-cocoa" },
      ],
    },
    {
      title: "Cancelled Orders",
      icon: <X className="h-4 w-4" />,
      items: [
        { id: "AK-2025-061", status: "Cancelled", note: "Refund processed", tone: "bg-rose/25 text-espresso" },
      ],
    },
  ];
  const visibleOrderGroup = orderGroups.find((group) => group.title === activeOrderGroup) ?? orderGroups[0];

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <SEO title="My Account" description="Akanksha Label account dashboard with profile, orders, wishlist, addresses and logout." />
      <section className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="rounded-[1.5rem] bg-espresso p-5 text-ivory shadow-soft">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">My Account</p>
              <h1 className="mt-1 font-serif text-4xl font-bold leading-tight">{customer?.name ?? "Akanksha Customer"}</h1>
              <p className="mt-1 text-sm text-ivory/70">{customer?.email ?? "Signed in"}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link to="/track-order">
                <Button variant="rose" size="sm">
                  Track Order
                </Button>
              </Link>
              <Button
                size="sm"
                variant="outline"
                className="border-white/30 bg-white/10 text-ivory hover:bg-white/15"
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <div className="rounded-[1rem] bg-white/65 p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-2xl font-bold">Orders</h2>
              <Link to="/track-order" className="text-xs font-bold uppercase tracking-[0.16em] text-cocoa hover:text-espresso">
                Track
              </Link>
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {orderGroups.map((group) => (
                <button
                  type="button"
                  key={group.title}
                  onClick={() => setActiveOrderGroup(group.title)}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-xs font-bold transition",
                    activeOrderGroup === group.title
                      ? "border-espresso bg-espresso text-ivory"
                      : "border-espresso/10 bg-blush/60 text-espresso hover:border-rose",
                  )}
                >
                  {group.icon}
                  {group.title}
                </button>
              ))}
            </div>
            <div className="mt-3 rounded-[0.9rem] bg-blush/55 p-3">
              <div className="flex items-center gap-2 text-sm font-bold">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-cocoa">{visibleOrderGroup.icon}</span>
                {visibleOrderGroup.title}
              </div>
              <div className="mt-3 space-y-2">
                {visibleOrderGroup.items.map((order) => (
                  <div key={order.id} className="rounded-2xl bg-white/70 p-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold">{order.id}</span>
                      <span className={cn("rounded-full px-2 py-0.5 font-bold", order.tone)}>{order.status}</span>
                    </div>
                    <p className="mt-1 text-espresso/58">{order.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            ["Cart", `${cartCount} items`, "/cart", <ShoppingCart className="h-4 w-4" />],
            ["Addresses", "India", "/account", <MapPin className="h-4 w-4" />],
            ["FAQ", "Help center", "/faq", <Search className="h-4 w-4" />],
            ["Subscribe", "New drops", "/subscribe", <Mail className="h-4 w-4" />],
          ].map(([title, text, href, icon]) => (
            <Link
              key={String(title)}
              to={String(href)}
              className="rounded-[1rem] bg-white/70 p-3 shadow-sm transition hover:-translate-y-0.5 hover:bg-white hover:shadow-soft"
            >
              <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-blush text-cocoa">{icon}</div>
              <h2 className="font-serif text-xl font-bold">{title}</h2>
              <p className="mt-1 text-xs text-espresso/62">{text}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function TrackOrderPage() {
  const [tracked, setTracked] = useState(false);
  const steps = ["Order Placed", "Packed", "Shipped", "Out for Delivery", "Delivered"];
  return (
    <>
      <SEO title="Track Order" description="Track Akanksha Label orders with a mock order timeline." />
      <PageHero title="Track Order" description="Enter your order ID, phone number, or email to view the delivery timeline." />
      <section className="mx-auto max-w-3xl px-4 py-12 lg:px-8">
        <form
          className="rounded-[2rem] bg-white/65 p-6 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            setTracked(true);
          }}
        >
          <label htmlFor="track" className="text-sm font-semibold">Order ID, phone or email</label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <Input id="track" required placeholder="AK-2026-001 or phone/email" />
            <Button type="submit">Track</Button>
          </div>
        </form>
        <div className="mt-8 rounded-[2rem] bg-white/65 p-6 shadow-soft">
          <h2 className="font-serif text-3xl font-bold">Mock Order Status</h2>
          <div className="mt-7 space-y-5">
            {steps.map((step, index) => (
              <div key={step} className="flex gap-4">
                <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", index <= (tracked ? 3 : 1) ? "bg-espresso text-ivory" : "bg-blush text-espresso/45")}>
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold">{step}</p>
                  <p className="text-sm text-espresso/60">{index <= (tracked ? 3 : 1) ? "Completed" : "Pending update"}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <SEO title="About Us" description="Read the Akanksha Label story, mission, values and why customers love the brand." />
      <PageHero title="About Akanksha Label" description="Soft elegance, flattering fits, and dreamy details for women who love feeling beautiful." image="/images/akanksha-hero.png" />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="font-serif text-5xl font-bold">Made to Feel Beautiful.</h2>
          <p className="mt-5 leading-8 text-espresso/70">
            Akanksha Label was created for women who love elegance, comfort and dreamy details. Every piece is selected to make you feel confident, feminine and beautiful.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Soft Details", "Comfort First", "Modern Feminine"].map((value) => (
              <div key={value} className="rounded-[1.5rem] bg-white/65 p-5 text-center shadow-soft">
                <Sparkles className="mx-auto h-6 w-6 text-champagne" />
                <p className="mt-3 text-sm font-bold">{value}</p>
              </div>
            ))}
          </div>
        </div>
        <img src="/images/product-fairy-frill-dress.png" alt="Akanksha Label fairy frill dress" className="h-full min-h-96 rounded-[2rem] object-cover shadow-boutique" loading="lazy" />
      </section>
    </>
  );
}

export function ContactPage() {
  const { notify } = useStore();
  return (
    <>
      <SEO title="Contact" description="Contact Akanksha Label support by form, email, WhatsApp or Instagram." />
      <PageHero title="Contact Us" description="Questions about sizing, orders, styling or new drops? We are here to help." />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[1fr_0.85fr] lg:px-8">
        <form
          className="rounded-[2rem] bg-white/65 p-6 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            notify("Message sent", "Support form submitted in demo mode.");
            (event.currentTarget as HTMLFormElement).reset();
          }}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" />
            <Field label="Email" type="email" />
            <Field label="Phone" type="tel" />
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="subject">Subject</label>
              <Input id="subject" placeholder="Sizing, order, styling..." />
            </div>
          </div>
          <div className="mt-4">
            <label className="mb-2 block text-sm font-semibold" htmlFor="message">Message</label>
            <Textarea id="message" required placeholder="Tell us how we can help." />
          </div>
          <Button type="submit" className="mt-5">Send Message</Button>
        </form>
        <aside className="space-y-4">
          <InfoCard icon={<Mail />} title="Email" text="support@akankshalabel.com" />
          <InfoCard icon={<Phone />} title="WhatsApp Support" text="Connect with us for order and size help." action="Open WhatsApp" />
          <InfoCard icon={<Sparkles />} title="Instagram" text="@akankshalabel placeholder" action="Follow" />
          <InfoCard icon={<MapPin />} title="Location" text="India" />
          <Link to="/faq" className="block rounded-[1.5rem] bg-blush p-5 font-semibold shadow-soft">FAQ quick links →</Link>
        </aside>
      </section>
    </>
  );
}

export function FAQPage() {
  return (
    <>
      <SEO title="FAQ" description="Akanksha Label frequently asked questions about shipping, tracking, payments, returns and size." />
      <PageHero title="FAQ" description="Answers to the most common Akanksha Label shopping questions." />
      <FAQSection standalone />
    </>
  );
}

export function SubscribePage() {
  const { notify } = useStore();

  return (
    <>
      <SEO title="Subscribe" description="Join the Akanksha Label Club for new drops, offers and styling edits." />
      <PageHero
        title="Akanksha Label Club"
        eyebrow="Subscribe"
        description="Be the first to know about new drops, offers and styling edits."
        image="/images/product-champagne-evening-dress.png"
      />
      <section className="mx-auto max-w-3xl px-4 py-10 lg:px-8">
        <div className="rounded-[1.5rem] bg-espresso p-6 text-ivory shadow-boutique sm:p-8">
          <Mail className="h-8 w-8 text-champagne" />
          <h2 className="mt-4 font-serif text-4xl font-bold">Join the Club</h2>
          <p className="mt-2 text-sm leading-7 text-ivory/72">
            New launches, soft styling notes and boutique offers, all in one gentle inbox edit.
          </p>
          <form
            className="mt-6 flex flex-col gap-3 sm:flex-row"
            onSubmit={(event) => {
              event.preventDefault();
              notify("Subscribed successfully", "You are now on the Akanksha Label list.");
              event.currentTarget.reset();
            }}
          >
            <label htmlFor="subscribe-email" className="sr-only">Email address</label>
            <Input id="subscribe-email" type="email" required placeholder="you@example.com" className="bg-ivory text-espresso" />
            <Button type="submit" variant="rose">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}

export function PolicyPage({ type }: { type: keyof typeof policyCopy }) {
  const page = policyCopy[type];
  return (
    <>
      <SEO title={page.title} description={`${page.title} for Akanksha Label.`} />
      <PageHero title={page.title} description={page.description} />
      <section className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <div className="rounded-[2rem] bg-white/65 p-6 shadow-soft">
          <div className="space-y-4">
            {page.sections.map((section) => (
              <p key={section} className="rounded-3xl bg-blush/65 p-5 leading-8 text-espresso/72">{section}</p>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, clearCart, notify } = useStore();
  return (
    <>
      <SEO title="Checkout" description="Akanksha Label checkout placeholder with shipping address, payment methods and order summary." />
      <PageHero title="Checkout" description="A mock checkout flow ready to connect with payment and order APIs." />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[1fr_380px] lg:px-8">
        <form
          className="rounded-[2rem] bg-white/65 p-6 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            notify("Order placed", "Your mock Akanksha Label order is confirmed.");
            clearCart();
            navigate("/checkout/success");
          }}
        >
          <h2 className="font-serif text-4xl font-bold">Shipping Address</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" />
            <Field label="Phone" type="tel" />
            <Field label="Email" type="email" />
            <Field label="Pincode" />
            <div className="sm:col-span-2">
              <label htmlFor="address" className="mb-2 block text-sm font-semibold">Address</label>
              <Textarea id="address" required />
            </div>
          </div>
          <h2 className="mt-8 font-serif text-4xl font-bold">Payment Method</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {["UPI", "Card", "COD"].map((method) => (
              <label key={method} className="flex cursor-pointer items-center gap-3 rounded-3xl border border-espresso/10 bg-white/65 p-4">
                <input type="radio" name="payment" defaultChecked={method === "UPI"} className="accent-rose" />
                <span className="font-semibold">{method}</span>
              </label>
            ))}
          </div>
          <Button type="submit" className="mt-8" disabled={!cart.length}>
            Place Order
          </Button>
        </form>
        <PriceSummary checkout />
      </section>
    </>
  );
}

export function SuccessPage() {
  return (
    <>
      <SEO title="Order Success" description="Mock Akanksha Label order success page." />
      <section className="mx-auto max-w-3xl px-4 py-24 text-center lg:px-8">
        <div className="rounded-[2rem] bg-white/65 p-10 shadow-boutique">
          <CheckCircle2 className="mx-auto h-14 w-14 text-champagne" />
          <h1 className="mt-5 font-serif text-5xl font-bold">Order Placed</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-espresso/65">
            Your mock Akanksha Label order is confirmed. Connect a backend later to generate real order IDs, invoices and payment status.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/track-order"><Button>Track Order</Button></Link>
            <Link to="/new-arrivals"><Button variant="outline">Continue Shopping</Button></Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function AdminPage() {
  return (
    <>
      <SEO title="Admin Dashboard" description="Hidden Akanksha Label admin mock dashboard for orders, revenue, products and customers." />
      <PageHero title="Admin Mock" description="A hidden dashboard shell for future product, order and customer management." />
      <section className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-4 md:grid-cols-4">
          {[
            ["Total Orders", "128"],
            ["Revenue", "₹2.8L"],
            ["Products", String(products.length)],
            ["Customers", "742"],
          ].map(([label, value]) => (
            <article key={label} className="rounded-[1.5rem] bg-white/65 p-6 shadow-soft">
              <p className="text-sm font-semibold text-espresso/55">{label}</p>
              <p className="mt-2 font-serif text-4xl font-bold">{value}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="overflow-hidden rounded-[1.5rem] bg-white/65 shadow-soft">
            <table className="w-full text-left text-sm">
              <thead className="bg-blush text-espresso/60">
                <tr>
                  <th className="p-4">Product</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Stock</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(0, 8).map((product) => (
                  <tr key={product.id} className="border-t border-espresso/10">
                    <td className="p-4 font-semibold">{product.name}</td>
                    <td className="p-4">{product.category}</td>
                    <td className="p-4">{formatPrice(product.price)}</td>
                    <td className="p-4">{product.stock}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <form className="rounded-[1.5rem] bg-white/65 p-6 shadow-soft">
            <h2 className="font-serif text-3xl font-bold">Add Product Mock</h2>
            <div className="mt-5 space-y-4">
              <Field label="Product name" />
              <Field label="Price" type="number" />
              <Field label="Category" />
              <Button type="button">Save Draft</Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" description="The requested Akanksha Label page was not found." />
      <section className="mx-auto max-w-3xl px-4 py-24 text-center lg:px-8">
        <h1 className="font-serif text-[clamp(2.7rem,12vw,4.5rem)] font-bold leading-tight">Page not found</h1>
        <p className="mt-4 text-espresso/65">This page is not part of the current Akanksha Label edit.</p>
        <Link to="/" className="mt-8 inline-flex"><Button>Back Home</Button></Link>
      </section>
    </>
  );
}

function FAQSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={cn("mx-auto max-w-4xl px-4 lg:px-8", standalone ? "py-12" : "py-16")}>
      {!standalone ? <SectionHeader eyebrow="FAQ" title="Need a Little Help?" /> : null}
      <Accordion type="single" collapsible className="rounded-[2rem] bg-white/65 px-6 shadow-soft">
        {faqItems.map((item) => (
          <AccordionItem key={item.question} value={item.question}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function PriceSummary({ checkout = false }: { checkout?: boolean }) {
  const { subtotal, discount, shipping, total, applyCoupon } = useStore();
  const [code, setCode] = useState("");
  return (
    <aside className="h-fit rounded-[2rem] bg-white/65 p-6 shadow-soft lg:sticky lg:top-32">
      <h2 className="font-serif text-3xl font-bold">Order Summary</h2>
      {!checkout ? (
        <form
          className="mt-5 flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            applyCoupon(code || "AKANKSHA10");
          }}
        >
          <label htmlFor="coupon" className="sr-only">Coupon code</label>
          <Input id="coupon" value={code} onChange={(event) => setCode(event.target.value)} placeholder="AKANKSHA10" />
          <Button type="submit" variant="outline">Apply</Button>
        </form>
      ) : null}
      <div className="mt-6 space-y-4 text-sm">
        <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
        <SummaryRow label="Discount" value={`-${formatPrice(discount)}`} />
        <SummaryRow label="Shipping" value={shipping ? formatPrice(shipping) : "Free"} />
        <div className="border-t border-espresso/10 pt-4">
          <SummaryRow label="Total" value={formatPrice(total)} strong />
        </div>
      </div>
      {!checkout ? (
        <div className="mt-7 space-y-3">
          <Link to="/checkout"><Button className="w-full" disabled={!subtotal}>Checkout</Button></Link>
          <Link to="/new-arrivals"><Button variant="outline" className="w-full">Continue Shopping</Button></Link>
        </div>
      ) : null}
      <div className="mt-6 rounded-3xl bg-blush p-4 text-sm leading-7 text-espresso/65">
        <ShieldCheck className="mb-2 h-5 w-5 text-champagne" />
        Secure payment integration placeholder for UPI, Cards and COD.
      </div>
    </aside>
  );
}

function SummaryRow({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between", strong && "text-lg font-bold")}>
      <span className="text-espresso/60">{label}</span>
      <span>{value}</span>
    </div>
  );
}

function SizeGuide() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="px-0 text-cocoa">
          Size guide
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle className="font-serif text-4xl">Size Guide</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-espresso/65">Mock measurements for future product sizing.</DialogDescription>
        <div className="mt-6 overflow-hidden rounded-3xl border border-espresso/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-blush">
              <tr>
                {["Size", "Bust", "Waist", "Hip"].map((head) => <th key={head} className="p-3">{head}</th>)}
              </tr>
            </thead>
            <tbody>
              {["XS", "S", "M", "L", "XL", "XXL"].map((size, index) => (
                <tr key={size} className="border-t border-espresso/10">
                  <td className="p-3 font-semibold">{size}</td>
                  <td className="p-3">{32 + index * 2}"</td>
                  <td className="p-3">{26 + index * 2}"</td>
                  <td className="p-3">{34 + index * 2}"</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FilterBlock({ title, children }: React.PropsWithChildren<{ title: string }>) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-espresso/55">{title}</h3>
      {children}
    </div>
  );
}

function FilterPill({ active, onClick, children }: React.PropsWithChildren<{ active: boolean; onClick: () => void }>) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-full border px-3 py-2 text-xs font-semibold transition",
        active ? "border-espresso bg-espresso text-ivory" : "border-espresso/12 bg-white/75 text-espresso/72 hover:border-rose",
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

function EmptyState({ icon, title, text, action }: { icon: React.ReactNode; title: string; text: string; action?: React.ReactNode }) {
  return (
    <div className="rounded-[2rem] bg-white/65 p-10 text-center shadow-soft">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blush text-cocoa">{icon}</div>
      <h2 className="mt-5 font-serif text-4xl font-bold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-7 text-espresso/65">{text}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  autoComplete,
}: {
  label: string;
  name?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) {
  const id = (name || label).toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold">{label}</label>
      <Input id={id} name={name || id} type={type} required placeholder={placeholder} autoComplete={autoComplete} />
    </div>
  );
}

function FormShell({ children, button }: React.PropsWithChildren<{ button: string }>) {
  const { notify } = useStore();
  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        notify(`${button} successful`, "Account flow is mocked for now.");
      }}
    >
      {children}
      <Button type="submit">{button}</Button>
    </form>
  );
}

function InfoCard({ icon, title, text, action }: { icon: React.ReactNode; title: string; text: string; action?: string }) {
  return (
    <div className="rounded-[1.5rem] bg-white/65 p-5 shadow-soft">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-blush text-cocoa">{icon}</div>
      <h2 className="font-serif text-3xl font-bold">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-espresso/65">{text}</p>
      {action ? <Button className="mt-4" size="sm" variant="outline">{action}</Button> : null}
    </div>
  );
}
