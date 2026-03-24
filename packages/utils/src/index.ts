import {
  BalloonProduct,
  CartItem,
  OrderStatus,
  ProductFilters,
} from "@balloon/types";

// ─── Price Formatting ─────────────────────────────────────────────────────────

/**
 * Formats a price given in cents as a USD currency string.
 * formatPrice(1999) → "$19.99"
 */
export function formatPrice(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

// ─── Tax Calculation ──────────────────────────────────────────────────────────

/**
 * Calculates tax on a subtotal (in cents).
 * Returns the tax amount in cents, rounded to the nearest cent.
 * Default rate is 8.875% (NYC sales tax).
 */
export function calcTax(subtotal: number, rate = 0.08875): number {
  return Math.round(subtotal * rate);
}

// ─── Order Status Pipeline ────────────────────────────────────────────────────

const STATUS_PIPELINE: Record<OrderStatus, OrderStatus[]> = {
  [OrderStatus.Pending]:        [OrderStatus.Confirmed, OrderStatus.Cancelled],
  [OrderStatus.Confirmed]:      [OrderStatus.Processing, OrderStatus.Cancelled],
  [OrderStatus.Processing]:     [OrderStatus.OutForDelivery, OrderStatus.Cancelled],
  [OrderStatus.OutForDelivery]: [OrderStatus.Delivered],
  [OrderStatus.Delivered]:      [OrderStatus.Refunded],
  [OrderStatus.Cancelled]:      [],
  [OrderStatus.Refunded]:       [],
};

/**
 * Returns the valid next statuses from the current order status.
 * Terminal statuses (Cancelled, Refunded) return an empty array.
 */
export function getNextOrderStatuses(current: OrderStatus): OrderStatus[] {
  return STATUS_PIPELINE[current] ?? [];
}

// ─── ID Generation ────────────────────────────────────────────────────────────

/**
 * Generates a short random alphanumeric ID with an optional prefix.
 * generateId()        → "ABC12345"
 * generateId("ORD")  → "ORD-ABC12345"
 */
export function generateId(prefix?: string): string {
  const id = Math.random().toString(36).slice(2, 10).toUpperCase();
  return prefix ? `${prefix}-${id}` : id;
}

// ─── Cart Calculations ────────────────────────────────────────────────────────

/** Sums price × quantity for all cart items. Returns total in cents. */
export function calcCartSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
}

/** Free shipping on orders $50+, otherwise $5.99 flat. Returns cents. */
export function calcShipping(subtotalCents: number): number {
  return subtotalCents >= 5000 ? 0 : 599;
}

/** Full order total: subtotal + shipping + tax. All values in cents. */
export function calcOrderTotal(subtotal: number, shipping: number, tax: number): number {
  return subtotal + shipping + tax;
}

// ─── Order Status Helpers ─────────────────────────────────────────────────────

const STATUS_LABELS: Record<OrderStatus, string> = {
  [OrderStatus.Pending]:        "Pending",
  [OrderStatus.Confirmed]:      "Confirmed",
  [OrderStatus.Processing]:     "Processing",
  [OrderStatus.OutForDelivery]: "Out for Delivery",
  [OrderStatus.Delivered]:      "Delivered",
  [OrderStatus.Cancelled]:      "Cancelled",
  [OrderStatus.Refunded]:       "Refunded",
};

/** Returns a human-readable label for an order status. */
export function getOrderStatusLabel(status: OrderStatus): string {
  return STATUS_LABELS[status];
}

const STATUS_COLORS: Record<OrderStatus, string> = {
  [OrderStatus.Pending]:        "#6b7280",
  [OrderStatus.Confirmed]:      "#3b82f6",
  [OrderStatus.Processing]:     "#6366f1",
  [OrderStatus.OutForDelivery]: "#f59e0b",
  [OrderStatus.Delivered]:      "#22c55e",
  [OrderStatus.Cancelled]:      "#ef4444",
  [OrderStatus.Refunded]:       "#a855f7",
};

/** Returns a hex color for use in status indicators. */
export function getOrderStatusColor(status: OrderStatus): string {
  return STATUS_COLORS[status];
}

// ─── Date Formatting ──────────────────────────────────────────────────────────

/**
 * Formats an ISO 8601 date string as a human-readable date.
 * formatDate("2026-03-10T09:00:00Z") → "Mar 10, 2026"
 */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ─── Validation ───────────────────────────────────────────────────────────────

/** Returns true if the string is a syntactically valid email address. */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Returns true if the string is a valid US ZIP code (5 digits or ZIP+4). */
export function isValidZip(zip: string): boolean {
  return /^\d{5}(-\d{4})?$/.test(zip);
}

// ─── Product Filtering ────────────────────────────────────────────────────────

/**
 * Filters a product list by the given ProductFilters criteria.
 * All filters are optional and additive (AND logic).
 */
export function filterProducts(
  products: BalloonProduct[],
  filters: ProductFilters
): BalloonProduct[] {
  return products.filter((p) => {
    if (filters.material && filters.material !== "all") {
      if (p.material !== filters.material) return false;
    }
    if (filters.minPrice !== undefined && p.price < filters.minPrice) return false;
    if (filters.maxPrice !== undefined && p.price > filters.maxPrice) return false;
    if (filters.color && !p.color.toLowerCase().includes(filters.color.toLowerCase())) {
      return false;
    }
    if (filters.inStockOnly && p.stock === 0) return false;
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description?.toLowerCase().includes(q)) {
        return false;
      }
    }
    return true;
  });
}
