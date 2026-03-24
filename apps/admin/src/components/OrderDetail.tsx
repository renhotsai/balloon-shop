"use client";

import { Order } from "@balloon/types";
import { formatPrice, getNextOrderStatuses } from "@balloon/utils";
import { StatusBadge, Button, Card } from "@balloon/ui";
import { useOrders } from "@/context/OrdersContext";

interface OrderDetailProps {
  order: Order;
}

export function OrderDetail({ order }: OrderDetailProps) {
  const { advanceStatus } = useOrders();
  const nextStatuses = getNextOrderStatuses(order.status);

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 font-mono">{order.id}</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Placed {new Date(order.createdAt).toLocaleString("en-US")}
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      {/* Advance status */}
      {nextStatuses.length > 0 && (
        <Card>
          <p className="text-sm font-semibold text-gray-700 mb-3">Advance Order Status</p>
          <div className="flex flex-wrap gap-2">
            {nextStatuses.map((s) => (
              <Button
                key={s}
                variant={s === "cancelled" || s === "refunded" ? "danger" : "primary"}
                size="sm"
                onClick={() => advanceStatus(order.id, s)}
              >
                Mark as {s.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </Button>
            ))}
          </div>
        </Card>
      )}

      {/* Customer */}
      <Card>
        <h2 className="font-semibold text-gray-800 mb-3">Customer</h2>
        <p className="font-medium text-gray-900">{order.customer.name}</p>
        <p className="text-sm text-gray-500">{order.customer.email}</p>
        <p className="text-sm text-gray-500 mt-1">
          {order.customer.address.line1}, {order.customer.address.city},{" "}
          {order.customer.address.state} {order.customer.address.zip}
        </p>
      </Card>

      {/* Items */}
      <Card padding="none">
        <h2 className="font-semibold text-gray-800 px-5 pt-5 mb-3">Items</h2>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-y border-gray-100">
            <tr>
              {["Product", "Material", "Qty", "Unit Price", "Line Total"].map((h) => (
                <th key={h} className="px-5 py-2 text-left font-medium text-gray-600">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {order.items.map((item) => (
              <tr key={item.product.id}>
                <td className="px-5 py-3 font-medium text-gray-900">{item.product.name}</td>
                <td className="px-5 py-3 text-gray-500 capitalize">{item.product.material}</td>
                <td className="px-5 py-3 text-gray-700">{item.quantity}</td>
                <td className="px-5 py-3 text-gray-700">{formatPrice(item.unitPrice)}</td>
                <td className="px-5 py-3 font-semibold text-gray-900">{formatPrice(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-5 py-4 border-t border-gray-100 flex flex-col items-end gap-1 text-sm">
          <div className="flex gap-8 text-gray-600">
            <span>Subtotal</span><span>{formatPrice(order.total - order.tax)}</span>
          </div>
          <div className="flex gap-8 text-gray-600">
            <span>Tax</span><span>{formatPrice(order.tax)}</span>
          </div>
          <div className="flex gap-8 font-bold text-gray-900 text-base border-t border-gray-200 pt-2 mt-1">
            <span>Total</span><span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </Card>

      {/* Notes */}
      {order.notes && (
        <Card>
          <h2 className="font-semibold text-gray-800 mb-2">Notes</h2>
          <p className="text-sm text-gray-600">{order.notes}</p>
        </Card>
      )}
    </div>
  );
}
