"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useOrders } from "@/context/OrdersContext";
import { Sidebar } from "@/components/Sidebar";
import { OrderDetail } from "@/components/OrderDetail";

export default function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { getOrder } = useOrders();
  const order = getOrder(id);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 p-8 max-w-4xl">
        <Link href="/orders" className="text-sm text-indigo-600 hover:underline mb-6 block">
          ← Back to orders
        </Link>
        {order ? (
          <OrderDetail order={order} />
        ) : (
          <p className="text-gray-500">
            Order <span className="font-mono">{id}</span> not found.
          </p>
        )}
      </div>
    </div>
  );
}
