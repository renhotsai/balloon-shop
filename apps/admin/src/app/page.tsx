"use client";

import { useOrders, OrdersProvider } from "@/context/OrdersContext";
import { OrderStatus } from "@balloon/types";
import { formatPrice } from "@balloon/utils";
import { Card } from "@balloon/ui";
import { Sidebar } from "@/components/Sidebar";

function DashboardInner() {
  const { orders } = useOrders();
  const activeOrders   = orders.filter((o) => ![OrderStatus.Delivered, OrderStatus.Cancelled, OrderStatus.Refunded].includes(o.status));
  const totalRevenue   = orders.filter((o) => o.status === OrderStatus.Delivered).reduce((s, o) => s + o.total, 0);
  const pendingCount   = orders.filter((o) => o.status === OrderStatus.Pending).length;
  const cancelledCount = orders.filter((o) => o.status === OrderStatus.Cancelled || o.status === OrderStatus.Refunded).length;

  const stats = [
    { label: "Total Orders",        value: orders.length.toString(),     color: "bg-indigo-50 text-indigo-700" },
    { label: "Active Orders",       value: activeOrders.length.toString(), color: "bg-blue-50 text-blue-700"   },
    { label: "Pending",             value: pendingCount.toString(),      color: "bg-yellow-50 text-yellow-700" },
    { label: "Revenue",             value: formatPrice(totalRevenue),    color: "bg-green-50 text-green-700"   },
    { label: "Cancelled/Refunded",  value: cancelledCount.toString(),    color: "bg-red-50 text-red-700"       },
  ];

  return (
    <div className="flex-1 p-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className={s.color}>
            <p className="text-xs font-medium opacity-70 mb-1">{s.label}</p>
            <p className="text-2xl font-bold">{s.value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function AdminHomePage() {
  return (
    <OrdersProvider>
      <div className="flex min-h-screen">
        <Sidebar />
        <DashboardInner />
      </div>
    </OrdersProvider>
  );
}
