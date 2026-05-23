import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { MenuItem } from "@/data/menu";
import { useCart } from "./CartProvider";

export function FoodCard({ item }: { item: MenuItem }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover-lift border border-border/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
        />
        {item.bestSeller && (
          <span className="absolute top-3 left-3 px-3 py-1 text-[10px] tracking-widest uppercase font-bold bg-gradient-gold text-noir rounded-full shadow-gold">
            Best Seller
          </span>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-noir/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-xl text-foreground">{item.name}</h3>
          <span className="font-display text-lg gold-text shrink-0">${item.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-2">{item.description}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center border border-border rounded-full">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2 hover:text-gold transition" aria-label="Decrease"><Minus className="w-3 h-3" /></button>
            <span className="px-3 text-sm font-medium tabular-nums">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="p-2 hover:text-gold transition" aria-label="Increase"><Plus className="w-3 h-3" /></button>
          </div>
          <button
            onClick={() => { add(item, qty); toast.success(`${item.name} added`, { description: `Qty: ${qty}` }); setQty(1); }}
            className="flex-1 px-4 py-2 bg-noir text-cream text-sm font-medium rounded-full hover:bg-gradient-gold hover:text-noir transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}
