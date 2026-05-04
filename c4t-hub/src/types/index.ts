export type Faculty = "CB" | "GE" | "CB elective";

export type Product = {
  id: string;
  slug: string;
  course_code: string;
  title: string;
  faculty: Faculty;
  year: 1 | 2 | 3 | 4;
  short_desc: string;
  long_desc: string;
  price_single: number;
  price_bundle: number;
  original_price: number;
  lecture_count: number;
  exercise_count: number;
  notion_master_url: string;
  thumbnail_url: string;
  gallery_urls: string[];
  is_featured: boolean;
  is_bestseller: boolean;
  review_count: number;
  rating: number;
  created_at: string;
};

export type Bundle = {
  id: string;
  slug: string;
  title: string;
  description: string;
  product_slugs: string[];
  price: number;
  original_price: number;
  features: string[];
  is_best_value: boolean;
  created_at: string;
};

export type Discount = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  max_uses: number;
  used_count: number;
  expires_at: string | null;
  applies_to: "all" | "bundles" | "singles";
};

export type CartItemType = "course" | "lecture" | "bundle";

export type CartItem = {
  id: string;
  slug: string;
  title: string;
  type: CartItemType;
  lecture_number?: number;
  unit_price: number;
  qty: number;
  thumbnail_url?: string;
  notion_master_url?: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  subtotal: number;
  discount: { code: string; amount: number } | null;
  total: number;
  email: string | null;
  created_at: string;
};

export type ContactSubmission = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
};

export type AppliedDiscount = {
  code: string;
  amount: number;
};
