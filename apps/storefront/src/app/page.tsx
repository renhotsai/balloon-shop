"use client";

import { useState } from "react";
import { BalloonMaterial } from "@balloon/types";
import { filterProducts } from "@balloon/utils";
import { PRODUCTS } from "@/data/products";
import { FilterBar } from "@/components/FilterBar";
import { ProductGrid } from "@/components/ProductGrid";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  const [activeMaterial, setActiveMaterial] = useState<BalloonMaterial | "all">("all");

  const filtered = filterProducts(PRODUCTS, {
    material: activeMaterial,
  });

  return (
    <CartProvider>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Our Balloons</h1>
          <p className="text-gray-500">Premium quality for every celebration</p>
        </div>
        <div className="mb-6">
          <FilterBar active={activeMaterial} onChange={setActiveMaterial} />
        </div>
        <ProductGrid products={filtered} />
      </main>
    </CartProvider>
  );
}
