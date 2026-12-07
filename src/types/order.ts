import type { OrderItem } from "./order-item";

export interface Order {
  id: string;
  userID: number;
  date: string;
  items: OrderItem[];
  totalAmount: number;
}
