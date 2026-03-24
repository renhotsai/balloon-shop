"use client";

import Link from "next/link";
import { Order } from "@balloon/types";
import { formatPrice } from "@balloon/utils";
import { StatusBadge } from "@balloon/ui";

interface OrdersTableProps {
  orders: Order[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  if (orders.length === 0) {
    return <p className="text-center py-12 text-gray-500">No orders found.</p>;
  }
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {["Order ID", "Customer", "Items", "Total", "Status", "Date", ""].map((h) => (
              <th key={h} className="px-4 py-3 text-left font-semibold text-gray-600">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-4 py-3 font-mono font-medium text-indigo-600">{order.id}</td>
              <td className="px-4 py-3">
                <p className="font-medium text-gray-900">{order.customer.name}</p>
                <p className="text-xs text-gray-500">{order.customer.email}</p>
              </td>
              <td className="px-4 py-3 text-gray-600">
                {order.items.reduce((s, i) => s + i.quantity, 0)} items
              </td>
              <td className="px-4 py-3 font-semibold text-gray-900">{formatPrice(order.total)}</td>
              <td className="px-4 py-3"><StatusBadge status={order.status} /></td>
              <td className="px-4 py-3 text-gray-500">
                {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </td>
              <td className="px-4 py-3">
                <Link
                  href={`/orders/${order.id}`}
                  className="text-indigo-600 hover:text-indigo-800 font-medium text-xs"
                >
                  View →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
