"use client";

import { OrderStatus, OrderFilters } from "@balloon/types";
import { Input } from "@balloon/ui";

const ALL_STATUSES: Array<OrderStatus | "all"> = [
  "all",
  OrderStatus.Pending,
  OrderStatus.Confirmed,
  OrderStatus.Processing,
  OrderStatus.OutForDelivery,
  OrderStatus.Delivered,
  OrderStatus.Cancelled,
  OrderStatus.Refunded,
];

interface StatusFilterProps {
  filters: OrderFilters;
  onChange: (f: OrderFilters) => void;
}

export function StatusFilter({ filters, onChange }: StatusFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex-1 min-w-48">
        <Input
          placeholder="Search by order ID, name, email..."
          value={filters.searchQuery ?? ""}
          onChange={(e) => onChange({ ...filters, searchQuery: e.target.value })}
        />
      </div>
      <select
        value={filters.status ?? "all"}
        onChange={(e) => onChange({ ...filters, status: e.target.value as OrderStatus | "all" })}
        className="rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {ALL_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s === "all" ? "All Statuses" : s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
          </option>
        ))}
      </select>
    </div>
  );
}
