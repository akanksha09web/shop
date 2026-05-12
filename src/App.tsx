import { Route, Routes } from "react-router-dom";
import { Shell } from "./components/Shell";
import { StoreProvider } from "./context/StoreContext";
import { categories } from "./data/products";
import {
  AboutPage,
  AccountPage,
  AdminPage,
  AuthPage,
  CartPage,
  CheckoutPage,
  ContactPage,
  FAQPage,
  HomePage,
  ListingPage,
  NotFoundPage,
  PolicyPage,
  ProductDetailPage,
  SubscribePage,
  SuccessPage,
  TrackOrderPage,
  WishlistPage,
} from "./pages";

export default function App() {
  return (
    <StoreProvider>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<HomePage />} />
          <Route path="shop" element={<ListingPage title="Shop" />} />
          <Route path="new-arrivals" element={<ListingPage title="New Arrivals" newOnly />} />
          <Route path="dresses" element={<ListingPage title="Dresses" category="Dresses" />} />
          <Route path="tops" element={<ListingPage title="Tops" category="Tops" />} />
          <Route path="co-ord-sets" element={<ListingPage title="Co-ord Sets" category="Co-ord Sets" />} />
          <Route path="skirts-bottoms" element={<ListingPage title="Skirts & Bottoms" category="Skirts & Bottoms" />} />
          <Route path="fairy-kurti" element={<ListingPage title="Ethnic/Fairy Kurti Collection" category="Fairy Kurti" />} />
          <Route path="accessories" element={<ListingPage title="Accessories" category="Accessories" />} />
          <Route path="product/:slug" element={<ProductDetailPage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="wishlist" element={<WishlistPage />} />
          <Route path="login" element={<AuthPage />} />
          <Route path="account" element={<AccountPage />} />
          <Route path="track-order" element={<TrackOrderPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<FAQPage />} />
          <Route path="subscribe" element={<SubscribePage />} />
          <Route path="shipping-policy" element={<PolicyPage type="shipping" />} />
          <Route path="refund-return-policy" element={<PolicyPage type="returns" />} />
          <Route path="privacy-policy" element={<PolicyPage type="privacy" />} />
          <Route path="terms" element={<PolicyPage type="terms" />} />
          <Route path="checkout" element={<CheckoutPage />} />
          <Route path="checkout/success" element={<SuccessPage />} />
          <Route path="admin-akanksha" element={<AdminPage />} />
          <Route path="admin" element={<AdminPage />} />
          {categories.map((category) => (
            <Route key={category} path={`shop/${category.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} element={<ListingPage title={category} category={category} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </StoreProvider>
  );
}
