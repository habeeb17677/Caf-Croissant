import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { reviews } from "@/data/reviews";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/reviews")({
  component: ReviewsPage,
});

function ReviewsPage() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % reviews.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-5xl text-center">
        <SectionTitle overline="Témoignages" title="Loved by Miami" />
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.span key={i} initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: i * 0.1, type: "spring" }}>
                <Star className="w-7 h-7 fill-gold text-gold" />
              </motion.span>
            ))}
          </div>
          <span className="font-display text-3xl">4.6</span>
        </div>
        <p className="text-muted-foreground mb-16">581+ Happy Customers</p>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-3xl p-10 md:p-16 shadow-luxury"
            >
              <div className="flex justify-center gap-0.5 mb-6">
                {Array.from({ length: reviews[idx].rating }).map((_, j) => <Star key={j} className="w-5 h-5 fill-gold text-gold" />)}
              </div>
              <p className="font-serif italic text-2xl md:text-3xl leading-relaxed text-foreground mb-6">"{reviews[idx].text}"</p>
              <footer className="font-display text-gold">— {reviews[idx].name}</footer>
            </motion.blockquote>
          </AnimatePresence>
          <div className="flex justify-center gap-3 mt-6">
            <button onClick={() => setIdx((i) => (i - 1 + reviews.length) % reviews.length)} className="p-2 rounded-full border border-border hover:border-gold hover:text-gold transition"><ChevronLeft className="w-4 h-4" /></button>
            <button onClick={() => setIdx((i) => (i + 1) % reviews.length)} className="p-2 rounded-full border border-border hover:border-gold hover:text-gold transition"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-16 text-left">
          {reviews.map((r) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-card border border-border/60 hover-lift"
            >
              <div className="flex gap-0.5 mb-2">{Array.from({ length: r.rating }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />)}</div>
              <p className="text-sm text-foreground/80 italic">"{r.text}"</p>
              <p className="mt-3 text-xs font-display text-gold">— {r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
