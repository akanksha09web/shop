import { ToastDescription, ToastProvider, ToastRoot, ToastTitle, ToastViewport } from "../components/ui";
import { products } from "../data/products";
import type { CartItem, Product } from "../types";
import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

interface ToastMessage {
  id: number;
  title: string;
  description?: string;
}

interface CustomerProfile {
  name: string;
  email: string;
  phone?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlistIds: string[];
  coupon: string;
  customer: CustomerProfile | null;
  isAuthenticated: boolean;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  addToCart: (product: Product, size?: string, color?: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  moveWishlistToCart: (product: Product) => void;
  applyCoupon: (code: string) => void;
  login: (email: string, name?: string) => void;
  register: (profile: CustomerProfile) => void;
  logout: () => void;
  notify: (title: string, description?: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);
const CUSTOMER_STORAGE_KEY = "akanksha-label-customer";

function readStoredCustomer(): CustomerProfile | null {
  try {
    const stored = window.localStorage.getItem(CUSTOMER_STORAGE_KEY);
    return stored ? (JSON.parse(stored) as CustomerProfile) : null;
  } catch {
    return null;
  }
}

function writeStoredCustomer(customer: CustomerProfile | null) {
  try {
    if (customer) {
      window.localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customer));
      return;
    }
    window.localStorage.removeItem(CUSTOMER_STORAGE_KEY);
  } catch {
    // Auth persistence is a convenience for this frontend demo.
  }
}

export function StoreProvider({ children }: React.PropsWithChildren) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [coupon, setCoupon] = useState("");
  const [customer, setCustomer] = useState<CustomerProfile | null>(() => readStoredCustomer());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const notify = useCallback((title: string, description?: string) => {
    const id = Date.now();
    setToasts((current) => [...current, { id, title, description }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product: Product, size = product.sizes[0], color = product.colors[0], quantity = 1) => {
      setCart((current) => {
        const existing = current.find((item) => item.productId === product.id && item.size === size && item.color === color);
        if (existing) {
          return current.map((item) =>
            item.productId === product.id && item.size === size && item.color === color
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [...current, { productId: product.id, size, color, quantity }];
      });
      notify("Added to cart", `${product.name} is in your cart.`);
    },
    [notify],
  );

  const updateCartQuantity = useCallback((productId: string, size: string, color: string, quantity: number) => {
    setCart((current) =>
      current
        .map((item) =>
          item.productId === productId && item.size === size && item.color === color
            ? { ...item, quantity: Math.max(1, quantity) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((current) => current.filter((item) => !(item.productId === productId && item.size === size && item.color === color)));
    notify("Removed from cart");
  }, [notify]);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((current) => {
        if (current.includes(product.id)) {
          notify("Removed from wishlist", product.name);
          return current.filter((id) => id !== product.id);
        }
        notify("Added to wishlist", product.name);
        return [...current, product.id];
      });
    },
    [notify],
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      setWishlistIds((current) => current.filter((id) => id !== productId));
      notify("Removed from wishlist");
    },
    [notify],
  );

  const moveWishlistToCart = useCallback(
    (product: Product) => {
      addToCart(product);
      setWishlistIds((current) => current.filter((id) => id !== product.id));
    },
    [addToCart],
  );

  const cartProducts = useMemo(
    () =>
      cart.map((item) => ({
        item,
        product: products.find((product) => product.id === item.productId),
      })),
    [cart],
  );

  const subtotal = cartProducts.reduce((sum, { item, product }) => sum + (product?.price ?? 0) * item.quantity, 0);
  const discount = coupon ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal === 0 || subtotal - discount >= 1999 ? 0 : 99;
  const total = Math.max(0, subtotal - discount + shipping);

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      wishlistIds,
      coupon,
      customer,
      isAuthenticated: Boolean(customer),
      cartCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      wishlistCount: wishlistIds.length,
      subtotal,
      discount,
      shipping,
      total,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart: () => setCart([]),
      toggleWishlist,
      removeFromWishlist,
      isWishlisted: (productId: string) => wishlistIds.includes(productId),
      moveWishlistToCart,
      applyCoupon: (code: string) => {
        setCoupon(code.trim());
        notify("Coupon applied", "A soft 10% mock discount has been added.");
      },
      login: (email: string, name?: string) => {
        const profile = {
          email,
          name: name || email.split("@")[0] || "Akanksha Customer",
        };
        setCustomer(profile);
        writeStoredCustomer(profile);
        notify("Logged in", "Welcome back to Akanksha Label.");
      },
      register: (profile: CustomerProfile) => {
        setCustomer(profile);
        writeStoredCustomer(profile);
        notify("Account created", "Your Akanksha Label account is ready.");
      },
      logout: () => {
        setCustomer(null);
        writeStoredCustomer(null);
        notify("Logged out", "You have been signed out.");
      },
      notify,
    }),
    [
      addToCart,
      cart,
      customer,
      coupon,
      discount,
      moveWishlistToCart,
      notify,
      removeFromCart,
      removeFromWishlist,
      shipping,
      subtotal,
      toggleWishlist,
      total,
      updateCartQuantity,
      wishlistIds,
    ],
  );

  return (
    <StoreContext.Provider value={value}>
      <ToastProvider swipeDirection="right">
        {children}
        {toasts.map((toast) => (
          <ToastRoot
            key={toast.id}
            className="rounded-3xl border border-white/60 bg-ivory p-4 text-espresso shadow-boutique data-[state=open]:animate-fade-up"
          >
            <ToastTitle className="text-sm font-bold">{toast.title}</ToastTitle>
            {toast.description ? <ToastDescription className="mt-1 text-sm text-espresso/70">{toast.description}</ToastDescription> : null}
          </ToastRoot>
        ))}
        <ToastViewport />
      </ToastProvider>
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return context;
}
