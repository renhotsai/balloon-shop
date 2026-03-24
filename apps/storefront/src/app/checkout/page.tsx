"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { formatPrice, calcTax, generateId } from "@balloon/utils";
import { Button, Card, Input } from "@balloon/ui";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";

function CheckoutInner() {
  const { cart, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState("");
  const tax = calcTax(cart.subtotal);
  const total = cart.subtotal + tax;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const id = generateId();
    setOrderId(id);
    setSubmitted(true);
    clearCart();
  }

  if (submitted) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-5xl mb-4">🎉</p>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Order Placed!</h2>
        <p className="text-gray-500 mb-1">Your order ID is:</p>
        <p className="text-xl font-mono font-bold text-indigo-600 mb-6">{orderId}</p>
        <p className="text-sm text-gray-400">Check the admin panel to track your order status.</p>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Checkout</h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Card>
          <h2 className="font-semibold text-gray-800 mb-4">Contact Information</h2>
          <div className="flex flex-col gap-3">
            <Input label="Full Name" required placeholder="Jane Smith" />
            <Input label="Email" type="email" required placeholder="jane@example.com" />
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-gray-800 mb-4">Shipping Address</h2>
          <div className="flex flex-col gap-3">
            <Input label="Address Line 1" required placeholder="123 Main St" />
            <Input label="City" required placeholder="New York" />
            <div className="grid grid-cols-2 gap-3">
              <Input label="State" required placeholder="NY" />
              <Input label="ZIP" required placeholder="10001" />
            </div>
          </div>
        </Card>
        <Card>
          <h2 className="font-semibold text-gray-800 mb-3">Order Summary</h2>
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span>Subtotal</span><span>{formatPrice(cart.subtotal)}</span>
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-3">
            <span>Tax</span><span>{formatPrice(tax)}</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 border-t border-gray-200 pt-3">
            <span>Total</span><span>{formatPrice(total)}</span>
          </div>
        </Card>
        <Button type="submit" size="lg">
          Place Order — {formatPrice(total)}
        </Button>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <CartProvider>
      <Navbar />
      <CheckoutInner />
    </CartProvider>
  );
}
