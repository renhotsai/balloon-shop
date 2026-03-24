import {
  BalloonProduct,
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
 * Generates a short random alphanumeric ID.
 */
export function generateId(): string {
  return Math.random().toString(36).slice(2, 10).toUpperCase();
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
