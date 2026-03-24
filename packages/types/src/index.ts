// ─── Enums ────────────────────────────────────────────────────────────────────

export enum BalloonMaterial {
  Latex  = "latex",
  Foil   = "foil",
  Chrome = "chrome",
  Bubble = "bubble",
}

export enum OrderStatus {
  Pending         = "pending",
  Confirmed       = "confirmed",
  Processing      = "processing",
  OutForDelivery  = "out_for_delivery",
  Delivered       = "delivered",
  Cancelled       = "cancelled",
  Refunded        = "refunded",
}

// ─── Core Domain Types ────────────────────────────────────────────────────────

export interface BalloonProduct {
  id: string;
  name: string;
  /** Price in cents */
  price: number;
  material: BalloonMaterial;
  color: string;
  stock: number;
  imageUrl: string;
  description?: string;
}

export interface CartItem {
  product: BalloonProduct;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  /** Subtotal in cents */
  subtotal: number;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  address: Address;
}

export interface Address {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface OrderItem {
  product: BalloonProduct;
  quantity: number;
  /** Unit price in cents at time of order */
  unitPrice: number;
}

export interface Order {
  id: string;
  customer: Customer;
  items: OrderItem[];
  status: OrderStatus;
  /** Total in cents */
  total: number;
  /** Tax in cents */
  tax: number;
  createdAt: string;   // ISO 8601
  updatedAt: string;   // ISO 8601
  notes?: string;
}

// ─── API / Filter Types ───────────────────────────────────────────────────────

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ProductFilters {
  material?: BalloonMaterial | "all";
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  inStockOnly?: boolean;
  searchQuery?: string;
}

export interface OrderFilters {
  status?: OrderStatus | "all";
  searchQuery?: string;
  fromDate?: string;
  toDate?: string;
}
