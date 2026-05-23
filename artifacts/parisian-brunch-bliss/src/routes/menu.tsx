import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { menu, categories } from "@/data/menu";
import { FoodCard } from "@/components/FoodCard";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/menu")({
  component: MenuPage,
});

function MenuPage() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? menu : menu.filter((m) => m.category === cat);
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle overline="La Carte" title="Our Menu" subtitle="Every item is hand-crafted, never mass-produced." />
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium tracking-wide transition-all ${
                cat === c
                  ? "bg-gradient-gold text-noir shadow-gold"
                  : "bg-secondary/60 text-foreground/80 hover:bg-secondary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => <FoodCard key={item.id} item={item} />)}
        </motion.div>
      </div>
    </div>
  );
}
