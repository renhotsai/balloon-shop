"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice, calcTax } from "@balloon/utils";
import { Button, Card } from "@balloon/ui";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";

function CartPageInner() {
  const { cart, removeItem, updateQty } = useCart();
  const tax = calcTax(cart.subtotal);
  const total = cart.subtotal + tax;

  if (cart.items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-5xl mb-4">🎈</p>
        <p className="text-xl font-semibold text-gray-700 mb-6">Your cart is empty</p>
        <Link href="/"><Button>Shop Now</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Your Cart</h1>
      <div className="flex flex-col gap-4 mb-8">
        {cart.items.map((item) => (
          <Card key={item.product.id} className="flex items-center gap-4">
            <div className="flex-1">
              <p className="font-medium text-gray-900">{item.product.name}</p>
              <p className="text-sm text-gray-500">{formatPrice(item.product.price)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQty(item.product.id, item.quantity - 1)}
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
              >
                −
              </button>
              <span className="w-6 text-center font-medium">{item.quantity}</span>
              <button
                onClick={() => updateQty(item.product.id, item.quantity + 1)}
                className="w-7 h-7 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
              >
                +
              </button>
            </div>
            <p className="font-semibold w-16 text-right">
              {formatPrice(item.product.price * item.quantity)}
            </p>
            <Button variant="danger" size="sm" onClick={() => removeItem(item.product.id)}>
              Remove
            </Button>
          </Card>
        ))}
      </div>
      <Card>
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600 mb-3">
          <span>Tax (8.875%)</span><span>{formatPrice(tax)}</span>
        </div>
        <div className="flex justify-between font-bold text-gray-900 text-lg border-t border-gray-200 pt-3">
          <span>Total</span><span>{formatPrice(total)}</span>
        </div>
        <div className="mt-4 flex gap-3">
          <Link href="/" className="flex-1">
            <Button variant="secondary" className="w-full">Continue Shopping</Button>
          </Link>
          <Link href="/checkout" className="flex-1">
            <Button className="w-full">Checkout</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

export default function CartPage() {
  return (
    <CartProvider>
      <Navbar />
      <CartPageInner />
    </CartProvider>
  );
}
