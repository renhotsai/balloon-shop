import React from "react";
import { OrderStatus } from "@balloon/types";
import { Badge } from "./Badge";

type BadgeColor = "gray" | "blue" | "green" | "yellow" | "red" | "purple" | "indigo";

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: BadgeColor }> = {
  [OrderStatus.Pending]:        { label: "Pending",          color: "gray"   },
  [OrderStatus.Confirmed]:      { label: "Confirmed",        color: "blue"   },
  [OrderStatus.Processing]:     { label: "Processing",       color: "indigo" },
  [OrderStatus.OutForDelivery]: { label: "Out for Delivery", color: "yellow" },
  [OrderStatus.Delivered]:      { label: "Delivered",        color: "green"  },
  [OrderStatus.Cancelled]:      { label: "Cancelled",        color: "red"    },
  [OrderStatus.Refunded]:       { label: "Refunded",         color: "purple" },
};

interface StatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge color={config.color} className={className}>
      {config.label}
    </Badge>
  );
}
