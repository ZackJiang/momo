export type Category = {
  id: string;
  name: string;
  slug: string;
};

export type Review = {
  id: string;
  author: string;
  rating: number;
  content: string;
  createdAt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  category: string;
  categoryName: string;
  price: number;
  images: string[];
  summary: string;
  features: string[];
  rating: number;
  reviewCount: number;
  reviews: Review[];
  featured?: boolean;
};

export type ViewedProduct = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image: string;
};

export type PromoBanner = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  image: string;
  accent: string;
};

export type QuickLink = {
  id: string;
  label: string;
  description: string;
  href: string;
};

export type DealSection = {
  id: string;
  title: string;
  description: string;
  productIds: string[];
};

export type MockUser = {
  id: string;
  name: string;
  email: string;
};
