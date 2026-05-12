import { Heart, Search, ShoppingCart, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { products } from "../data/products";
import { formatPrice } from "../lib/utils";
import type { Product } from "../types";
import { Button, Dialog, DialogContent, DialogDescription, DialogTitle, Input } from "./ui";

export function SearchModal({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) {
      setQuery("");
    }
  }, [open]);

  const suggestions = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return products.slice(0, 6);
    return products
      .filter((product) =>
        [product.name, product.category, ...product.colors].some((field) => field.toLowerCase().includes(value)),
      )
      .slice(0, 8);
  }, [query]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[46%] sm:top-[42%]">
        <DialogTitle className="font-serif text-[clamp(2rem,8vw,2.75rem)] leading-tight">Search Akanksha Label</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-espresso/65">
          Find dreamy dresses, fairy kurtis, co-ords, tops, skirts and accessories.
        </DialogDescription>
        <label className="mt-6 block text-sm font-semibold" htmlFor="site-search">
          Search products
        </label>
        <div className="relative mt-2">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/45" />
          <Input
            id="site-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try blush, dress, kurti..."
            className="pl-11"
            autoFocus
          />
        </div>
        <div className="mt-6 space-y-3">
          {suggestions.length ? (
            suggestions.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                onClick={() => onOpenChange(false)}
              className="flex items-center gap-3 rounded-2xl bg-white/65 p-2.5 transition hover:bg-white sm:gap-4 sm:rounded-3xl sm:p-3"
            >
                <img src={product.images[0]} alt={product.name} className="h-14 w-14 rounded-xl object-cover sm:h-16 sm:w-16 sm:rounded-2xl" loading="lazy" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{product.name}</p>
                  <p className="text-sm text-espresso/55">
                    {product.category} · {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <div className="rounded-3xl bg-white/60 p-8 text-center">
              <p className="font-serif text-2xl">No soft matches yet</p>
              <p className="mt-2 text-sm text-espresso/60">Try another color, category, or product name.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function QuickViewModal({ product, onOpenChange }: { product: Product | null; onOpenChange: (open: boolean) => void }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");

  useEffect(() => {
    if (product) {
      setSize(product.sizes[0]);
      setColor(product.colors[0]);
    }
  }, [product]);

  if (!product) return null;

  return (
    <Dialog open={Boolean(product)} onOpenChange={onOpenChange}>
      <DialogContent>
        <div className="grid gap-6 md:grid-cols-[0.9fr_1fr]">
          <img src={product.images[0]} alt={product.name} className="aspect-[4/5] rounded-[1.1rem] object-cover sm:rounded-[1.5rem]" loading="lazy" />
          <div>
            <DialogTitle className="font-serif text-[clamp(2rem,8vw,3rem)] leading-tight">{product.name}</DialogTitle>
            <DialogDescription className="mt-2 text-sm text-espresso/65">{product.description}</DialogDescription>
            <div className="mt-4 flex items-center gap-3">
              <span className="text-xl font-bold">{formatPrice(product.price)}</span>
              {product.compareAtPrice ? <span className="text-espresso/40 line-through">{formatPrice(product.compareAtPrice)}</span> : null}
            </div>
            <div className="mt-3 flex items-center gap-1 text-sm text-espresso/65">
              <Star className="h-4 w-4 fill-champagne text-champagne" />
              {product.rating} · {product.reviewCount} reviews
            </div>
            <div className="mt-6 space-y-5">
              <ChoiceGroup label="Size" values={product.sizes} value={size} onChange={setSize} />
              <ChoiceGroup label="Color" values={product.colors} value={color} onChange={setColor} />
              <div className="flex flex-wrap gap-3">
                <Button
                  onClick={() => {
                    addToCart(product, size, color);
                    onOpenChange(false);
                  }}
                >
                  <ShoppingCart className="h-4 w-4" />
                  Add to cart
                </Button>
                <Button variant="outline" onClick={() => toggleWishlist(product)}>
                  <Heart className={isWishlisted(product.id) ? "h-4 w-4 fill-rose text-rose" : "h-4 w-4"} />
                  Wishlist
                </Button>
              </div>
              <Link to={`/product/${product.slug}`} className="inline-flex text-sm font-semibold text-cocoa underline-offset-4 hover:underline">
                View full details
              </Link>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function ChoiceGroup({
  label,
  values,
  value,
  onChange,
}: {
  label: string;
  values: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold">{label}</p>
      <div className="flex flex-wrap gap-2">
        {values.map((item) => (
          <button
            type="button"
            key={item}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              value === item ? "border-espresso bg-espresso text-ivory" : "border-espresso/12 bg-white/65 text-espresso hover:border-rose"
            }`}
            onClick={() => onChange(item)}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
