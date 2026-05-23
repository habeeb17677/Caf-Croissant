import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { menu, categories } from "@/data/menu";
import { FoodCard } from "@/components/FoodCard";
import { CheckoutForm } from "@/components/CheckoutForm";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/order")({
  component: OrderPage,
});

function OrderPage() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? menu : menu.filter((m) => m.category === cat);
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle overline="Livraison" title="Fresh French Favorites Delivered to You" subtitle="Order freshly baked pastries, artisan coffee, and delicious brunch favorites delivered with care." />

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                cat === c ? "bg-gradient-gold text-noir shadow-gold" : "bg-secondary/60 hover:bg-secondary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {filtered.map((item) => <FoodCard key={item.id} item={item} />)}
        </motion.div>

        <SectionTitle overline="Checkout" title="Complete Your Order" />
        <CheckoutForm />
      </div>
    </div>
  );
}
