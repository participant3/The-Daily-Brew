import type { Product } from "../types/product";

const API_URL = import.meta.env.VITE_REQRES_API_URL;
const API_KEY = import.meta.env.VITE_REQRES_API_KEY;

type ProductResponse = {
  id: string;
  data: {
    key?: string;
    name: string;
    price: number | string;
    category: "coffee" | "tea" | "pastries";
    image?: string | null;
    bestSeller: boolean;
    description: string;
    availableQuantity: number;
  };
};

type ApiResponse = {
  data: ProductResponse[];
};

export async function getProducts(): Promise<Product[]> {
  if (!API_URL?.trim() || !API_KEY?.trim()) {
    throw new Error(
      "Configure VITE_REQRES_API_URL and VITE_REQRES_API_KEY to load menu products.",
    );
  }

  const response = await fetch(API_URL, {
    signal: AbortSignal.timeout(10_000),
    headers: {
      "x-api-key": API_KEY,
      "X-Reqres-Env": "prod",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (HTTP ${response.status}).`);
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    throw new Error(
      "The products endpoint returned a non-JSON response. Check VITE_REQRES_API_URL.",
    );
  }

  const result: ApiResponse = await response.json();

  return result.data.map((record) => {
    const rawPrice = record.data.price;
    const price =
      typeof rawPrice === "string" && rawPrice.trim() !== ""
        ? Number(rawPrice)
        : rawPrice;

    if (typeof price !== "number") {
      throw new Error(`Invalid price for product ${record.id}`);
    }

    return {
      id: record.id,
      key: record.data.key,
      name: record.data.name,
      price,
      category: record.data.category,
      image: record.data.image ?? "",
      bestSeller: record.data.bestSeller,
      description: record.data.description,
      availableQuantity: record.data.availableQuantity,
    };
  });
}
