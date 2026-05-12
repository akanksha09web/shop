import { Check, Heart, ShoppingCart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { formatPrice } from "../lib/utils";
import type { Product } from "../types";
import { Badge, Button } from "./ui";
import { useStore } from "../context/StoreContext";

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { cart, addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);
  const inCart = cart.some((item) => item.productId === product.id);

  return (
    <article className="group min-w-0 rounded-[1rem] bg-white/65 p-1.5 shadow-soft transition duration-300 hover:-translate-y-1 hover:bg-white sm:rounded-[1.4rem] sm:p-2">
      <div className="relative overflow-hidden rounded-[0.85rem] bg-blush sm:rounded-[1.1rem]">
        <Link to={`/product/${product.slug}`} aria-label={`View ${product.name}`}>
          <img
            src={product.images[0]}
            alt={`${product.name} by Akanksha Label`}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
          />
        </Link>
        <div className="absolute left-2 top-2 flex flex-wrap gap-1.5 sm:left-3 sm:top-3 sm:gap-2">
          {product.isNew ? <Badge className="bg-ivory/90">New</Badge> : null}
          {product.isSale ? <Badge className="bg-rose/90">Sale</Badge> : null}
        </div>
        <button
          type="button"
          className="absolute right-2 top-2 rounded-full bg-white/85 p-1.5 text-espresso shadow-sm transition hover:bg-rose sm:right-3 sm:top-3 sm:p-2"
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          onClick={() => toggleWishlist(product)}
        >
          <Heart className={wishlisted ? "h-4 w-4 fill-rose text-rose sm:h-5 sm:w-5" : "h-4 w-4 sm:h-5 sm:w-5"} />
        </button>
        <div className="absolute inset-x-3 bottom-3 flex translate-y-4 gap-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <Button className="flex-1 bg-white text-espresso hover:bg-ivory" size="sm" onClick={() => onQuickView(product)}>
            <Sparkles className="h-4 w-4" />
            Quick view
          </Button>
        </div>
      </div>
      <div className="space-y-2 px-1.5 pb-2.5 pt-3 sm:space-y-3 sm:px-2 sm:pb-3 sm:pt-4">
        <div className="min-w-0">
          <Link to={`/product/${product.slug}`} className="block text-sm font-semibold leading-5 text-espresso transition hover:text-cocoa sm:text-base">
            {product.name}
          </Link>
          <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-espresso/45 sm:text-xs sm:tracking-[0.22em]">{product.category}</p>
        </div>
        <div className="flex items-end justify-between gap-2 sm:gap-3">
          <div className="min-w-0 flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="text-sm font-bold text-espresso sm:text-base">{formatPrice(product.price)}</span>
            {product.compareAtPrice ? <span className="text-xs text-espresso/40 line-through sm:text-sm">{formatPrice(product.compareAtPrice)}</span> : null}
          </div>
          <Button
            size="icon"
            variant={inCart ? "gold" : "rose"}
            className="h-9 w-9 shrink-0 sm:h-11 sm:w-11"
            aria-label={inCart ? `${product.name} is added to cart` : `Add ${product.name} to cart`}
            onClick={() => addToCart(product)}
          >
            {inCart ? <Check className="h-4 w-4 stroke-[3]" /> : <ShoppingCart className="h-4 w-4" />}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function ProductSkeleton() {
  return (
    <div className="rounded-[1.4rem] bg-white/50 p-2 shadow-soft">
      <div className="aspect-[4/5] animate-pulse rounded-[1.1rem] bg-espresso/10" />
      <div className="space-y-3 px-2 pb-3 pt-4">
        <div className="h-4 w-3/4 animate-pulse rounded-full bg-espresso/10" />
        <div className="h-3 w-1/2 animate-pulse rounded-full bg-espresso/10" />
        <div className="flex items-center justify-between">
          <div className="h-4 w-20 animate-pulse rounded-full bg-espresso/10" />
          <div className="h-10 w-10 animate-pulse rounded-full bg-espresso/10" />
        </div>
      </div>
    </div>
  );
}
