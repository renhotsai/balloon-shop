"use client";

import { OrdersProvider } from "@/context/OrdersContext";

export default function OrdersLayout({ children }: { children: React.ReactNode }) {
  return <OrdersProvider>{children}</OrdersProvider>;
}
