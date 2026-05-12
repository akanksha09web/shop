export type Category =
  | "Dresses"
  | "Tops"
  | "Co-ord Sets"
  | "Skirts & Bottoms"
  | "Fairy Kurti"
  | "Accessories";

export type SortOption =
  | "Featured"
  | "Newest"
  | "Price low to high"
  | "Price high to low"
  | "Bestselling";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  price: number;
  compareAtPrice?: number;
  images: string[];
  rating: number;
  reviewCount: number;
  sizes: string[];
  colors: string[];
  description: string;
  fabric: string;
  fit: string;
  care: string;
  isNew: boolean;
  isBestSeller: boolean;
  isSale: boolean;
  stock: number;
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}
