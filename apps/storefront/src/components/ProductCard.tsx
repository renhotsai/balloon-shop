"use client";

import Image from "next/image";
import { BalloonProduct } from "@balloon/types";
import { formatPrice } from "@balloon/utils";
import { Button, Badge, Card } from "@balloon/ui";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: BalloonProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  return (
    <Card hover className="flex flex-col overflow-hidden" padding="none">
      <div className="relative h-48 bg-gray-100">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          unoptimized
        />
        <div className="absolute top-2 right-2">
          <Badge color={product.stock === 0 ? "red" : "green"}>
            {product.stock === 0 ? "Out of stock" : `${product.stock} left`}
          </Badge>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 leading-tight">{product.name}</h3>
          <Badge color="indigo">{product.material}</Badge>
        </div>
        {product.description && (
          <p className="text-sm text-gray-500 flex-1">{product.description}</p>
        )}
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
          <Button
            size="sm"
            disabled={product.stock === 0}
            onClick={() => addItem(product)}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  );
}
