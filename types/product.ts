export type ProductCategory =
  | "iPhones"
  | "Android Phones"
  | "MacBooks"
  | "iPads"
  | "Phone Accessories"
  | "Other Gadgets";

export type ProductCondition =
  | "Brand New"
  | "UK Used"
  | "USA Used"
  | "Refurbished";

export type ProductStatus =
  | "Available"
  | "Out of Stock"
  | "Coming Soon";

export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  sortOrder: number;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brand: string;
  model: string;
  category: ProductCategory;
  description: string;
  condition: ProductCondition;
  price: number;
  previousPrice?: number;
  stockQuantity: number;
  status: ProductStatus;
  images: ProductImage[];
  specifications: ProductSpecification[];
  videoUrl?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ProductEnquiry {
  customerName: string;
  phoneNumber: string;
  productId?: string;
  productName: string;
  enquiryType: "BUY" | "SELL" | "SWAP";
  message: string;
}
