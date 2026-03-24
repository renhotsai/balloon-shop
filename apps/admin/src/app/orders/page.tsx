"use client";

import { useOrders } from "@/context/OrdersContext";
import { Sidebar } from "@/components/Sidebar";
import { OrdersTable } from "@/components/OrdersTable";
import { StatusFilter } from "@/components/StatusFilter";

export default function OrdersPage() {
  const { filteredOrders, filters, setFilters } = useOrders();
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Orders</h1>
        <div className="mb-4">
          <StatusFilter filters={filters} onChange={setFilters} />
        </div>
        <OrdersTable orders={filteredOrders} />
      </div>
    </div>
  );
}
