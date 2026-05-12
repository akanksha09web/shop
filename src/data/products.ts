import type { Category, Product } from "../types";
import { slugify } from "../lib/utils";

const image = (name: string) => `/images/product-${name}.png`;

const productImages = {
  rose: image("rose-muse-corset-dress"),
  kurti: image("ivory-fairy-sleeve-kurti"),
  coord: image("blush-dream-coord-set"),
  skirt: image("cocoa-satin-midi-skirt"),
  bowTop: image("pearl-bow-crop-top"),
  champagne: image("champagne-evening-dress"),
  floral: image("soft-bloom-floral-dress"),
  laceKurti: image("vanilla-lace-kurti"),
  mochaSkirt: image("mocha-wrap-skirt"),
  pinkTop: image("pink-cloud-top"),
  frill: image("fairy-frill-dress"),
  brownCoord: image("brown-muse-coord-set"),
};

const copy = {
  description:
    "A soft, romantic piece designed for easy everyday styling, pretty plans, and photo-worthy little moments.",
  fabric: "Premium blended fabric with a smooth hand-feel and soft drape.",
  fit: "Flattering boutique fit. Choose your usual size for comfort or size up for a relaxed look.",
  care: "Gentle hand wash separately in cold water. Dry in shade and steam lightly.",
};

const baseSizes = ["XS", "S", "M", "L", "XL", "XXL"];
const accessorySizes = ["Free Size"];
const colors = {
  blush: ["Blush Pink", "Ivory", "Rose"],
  cocoa: ["Cocoa", "Mocha", "Champagne"],
  soft: ["Ivory", "Vanilla", "Soft Pink"],
  berry: ["Rose", "Wine", "Champagne"],
  neutral: ["Ivory", "Nude Beige", "Warm Brown"],
};

function product(
  id: number,
  name: string,
  category: Category,
  price: number,
  compareAtPrice: number | undefined,
  img: string,
  flags: Partial<Pick<Product, "isNew" | "isBestSeller" | "isSale">>,
  colorSet: string[],
): Product {
  return {
    id: `ak-${String(id).padStart(3, "0")}`,
    slug: slugify(name),
    name,
    category,
    price,
    compareAtPrice,
    images: [img, img, img],
    rating: Number((4.4 + (id % 6) * 0.08).toFixed(1)),
    reviewCount: 18 + id * 7,
    sizes: category === "Accessories" ? accessorySizes : baseSizes,
    colors: colorSet,
    ...copy,
    isNew: Boolean(flags.isNew),
    isBestSeller: Boolean(flags.isBestSeller),
    isSale: Boolean(flags.isSale),
    stock: 8 + (id % 7) * 3,
  };
}

export const products: Product[] = [
  product(1, "Rose Muse Corset Dress", "Dresses", 1499, 2199, productImages.rose, { isNew: true, isBestSeller: true, isSale: true }, colors.blush),
  product(2, "Ivory Fairy Sleeve Kurti", "Fairy Kurti", 1299, 1799, productImages.kurti, { isNew: true, isBestSeller: true }, colors.soft),
  product(3, "Blush Dream Co-ord Set", "Co-ord Sets", 1799, 2499, productImages.coord, { isNew: true, isSale: true }, colors.blush),
  product(4, "Cocoa Satin Midi Skirt", "Skirts & Bottoms", 999, 1399, productImages.skirt, { isNew: true, isBestSeller: true, isSale: true }, colors.cocoa),
  product(5, "Pearl Bow Crop Top", "Tops", 899, 1199, productImages.bowTop, { isBestSeller: true }, colors.soft),
  product(6, "Champagne Evening Dress", "Dresses", 2199, 2999, productImages.champagne, { isBestSeller: true, isSale: true }, colors.cocoa),
  product(7, "Soft Bloom Floral Dress", "Dresses", 1699, 2299, productImages.floral, { isNew: true }, colors.blush),
  product(8, "Vanilla Lace Kurti", "Fairy Kurti", 1399, 1899, productImages.laceKurti, { isBestSeller: true }, colors.soft),
  product(9, "Mocha Wrap Skirt", "Skirts & Bottoms", 1099, 1499, productImages.mochaSkirt, { isSale: true }, colors.cocoa),
  product(10, "Pink Cloud Top", "Tops", 799, 1099, productImages.pinkTop, { isNew: true }, colors.blush),
  product(11, "Fairy Frill Dress", "Dresses", 1899, 2599, productImages.frill, { isBestSeller: true }, colors.berry),
  product(12, "Brown Muse Co-ord Set", "Co-ord Sets", 1899, 2599, productImages.brownCoord, { isBestSeller: true }, colors.cocoa),
  product(13, "Luna Rose Slip Dress", "Dresses", 1599, 2199, productImages.champagne, { isNew: true }, colors.berry),
  product(14, "Daisy Lace Peplum Top", "Tops", 949, 1299, productImages.bowTop, { isSale: true }, colors.soft),
  product(15, "Caramel Soft Knit Co-ord", "Co-ord Sets", 1999, 2699, productImages.brownCoord, { isNew: true }, colors.neutral),
  product(16, "Petal Button Midi Skirt", "Skirts & Bottoms", 1199, 1599, productImages.mochaSkirt, { isBestSeller: true }, colors.blush),
  product(17, "Dream Lace Fairy Kurti", "Fairy Kurti", 1499, 1999, productImages.kurti, { isSale: true }, colors.soft),
  product(18, "Satin Ribbon Hair Bow", "Accessories", 399, undefined, productImages.pinkTop, { isNew: true }, colors.blush),
  product(19, "Champagne Pearl Choker", "Accessories", 699, 999, productImages.bowTop, { isBestSeller: true }, colors.cocoa),
  product(20, "Ivory Organza Scrunchie Set", "Accessories", 349, undefined, productImages.laceKurti, { isNew: true }, colors.soft),
  product(21, "Rose Picnic Corset Top", "Tops", 999, 1399, productImages.pinkTop, { isBestSeller: true }, colors.blush),
  product(22, "Cocoa Pleated Trousers", "Skirts & Bottoms", 1399, 1899, productImages.skirt, { isNew: true }, colors.cocoa),
  product(23, "Blush Brunch Co-ord", "Co-ord Sets", 1699, 2299, productImages.coord, { isSale: true }, colors.blush),
  product(24, "Vanilla Fairy Everyday Kurti", "Fairy Kurti", 1199, 1699, productImages.laceKurti, { isBestSeller: true }, colors.soft),
];

export const categories: Category[] = [
  "Dresses",
  "Tops",
  "Co-ord Sets",
  "Skirts & Bottoms",
  "Fairy Kurti",
  "Accessories",
];

export const categoryRoutes: Record<Category, string> = {
  Dresses: "/dresses",
  Tops: "/tops",
  "Co-ord Sets": "/co-ord-sets",
  "Skirts & Bottoms": "/skirts-bottoms",
  "Fairy Kurti": "/fairy-kurti",
  Accessories: "/accessories",
};

export const routeCategories: Record<string, Category> = Object.fromEntries(
  Object.entries(categoryRoutes).map(([category, route]) => [route, category as Category]),
) as Record<string, Category>;
