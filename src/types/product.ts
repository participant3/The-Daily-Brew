export type ProductCategory = "coffee" | "tea" | "pastries";

export interface Product {
  id: string;
  key?: string;
  name: string;
  price: number;
  category: ProductCategory;
  image: string;
  bestSeller: boolean;
  description: string;
  availableQuantity: number;
}
