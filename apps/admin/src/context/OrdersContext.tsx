"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { Order, OrderStatus, OrderFilters } from "@balloon/types";
import { MOCK_ORDERS } from "@/data/orders";

interface OrdersContextValue {
  orders: Order[];
  filters: OrderFilters;
  setFilters: (f: OrderFilters) => void;
  filteredOrders: Order[];
  advanceStatus: (orderId: string, nextStatus: OrderStatus) => void;
  getOrder: (id: string) => Order | undefined;
}

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [filters, setFilters] = useState<OrderFilters>({ status: "all", searchQuery: "" });

  const filteredOrders = orders.filter((o) => {
    if (filters.status && filters.status !== "all" && o.status !== filters.status) return false;
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      if (
        !o.id.toLowerCase().includes(q) &&
        !o.customer.name.toLowerCase().includes(q) &&
        !o.customer.email.toLowerCase().includes(q)
      ) return false;
    }
    return true;
  });

  const advanceStatus = useCallback((orderId: string, nextStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: nextStatus, updatedAt: new Date().toISOString() }
          : o
      )
    );
  }, []);

  const getOrder = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders]
  );

  return (
    <OrdersContext.Provider value={{ orders, filters, setFilters, filteredOrders, advanceStatus, getOrder }}>
      {children}
    </OrdersContext.Provider>
  );
}

export function useOrders(): OrdersContextValue {
  const ctx = useContext(OrdersContext);
  if (!ctx) throw new Error("useOrders must be used within OrdersProvider");
  return ctx;
}
