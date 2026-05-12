export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  currency: string;
  images: string[];
  colors: ProductColor[];
  sizes: ProductSize[];
  category: string;
  collection: string;
  tags: string[];
  materials: string[];
  inventory: number;
  featured: boolean;
  createdAt: string;
}

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface ProductSize {
  label: string;
  available: boolean;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  products: Product[];
}

export interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}
