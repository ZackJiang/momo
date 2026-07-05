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

export type MockUser = {
  id: string;
  name: string;
  email: string;
};
