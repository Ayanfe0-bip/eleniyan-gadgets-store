
import { createClient } from "@/lib/supabase/server";
import type {
  Product,
  ProductCategory,
  ProductCondition,
  ProductImage,
  ProductSpecification,
  ProductStatus
} from "@/types/product";

interface ProductDatabaseRow {
  id: string;
  name: string;
  slug: string;
  brand: string;
  model: string;
  category: string;
  description: string;
  condition: string;
  price: number;
  previous_price: number | null;
  stock_quantity: number;
  status: string;
  images: ProductImage[];
  specifications: ProductSpecification[];
  video_url: string | null;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProductFilters {
  category?: ProductCategory;
  search?: string;
  featured?: boolean;
  limit?: number;
}

function formatProduct(row: ProductDatabaseRow): Product {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    brand: row.brand,
    model: row.model,
    category: row.category as ProductCategory,
    description: row.description,
    condition: row.condition as ProductCondition,
    price: Number(row.price),
    previousPrice:
      row.previous_price === null
        ? undefined
        : Number(row.previous_price),
    stockQuantity: row.stock_quantity,
    status: row.status as ProductStatus,
    images: row.images ?? [],
    specifications: row.specifications ?? [],
    videoUrl: row.video_url ?? undefined,
    featured: row.featured,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

export async function getProducts(
  filters: ProductFilters = {}
): Promise<Product[]> {
  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*")
    .eq("status", "Available")
    .order("created_at", { ascending: false });

  if (filters.category) {
    query = query.eq("category", filters.category);
  }

  if (filters.featured !== undefined) {
    query = query.eq("featured", filters.featured);
  }

  if (filters.search?.trim()) {
    const searchTerm = filters.search
      .trim()
      .replace(/[%_]/g, "");

    query = query.ilike("name", `%${searchTerm}%`);
  }

  if (filters.limit) {
    query = query.limit(
      Math.min(Math.max(filters.limit, 1), 100)
    );
  } else {
    query = query.limit(100);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Unable to retrieve products:", error.message);
    return [];
  }

  return (data as ProductDatabaseRow[]).map(formatProduct);
}

export async function getProductBySlug(
  slug: string
): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("status", "Available")
    .maybeSingle();

  if (error || !data) {
    return null;
  }

  return formatProduct(data as ProductDatabaseRow);
}

export async function getFeaturedProducts(
  limit = 8
): Promise<Product[]> {
  return getProducts({
    featured: true,
    limit
  });
}
