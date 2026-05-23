import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const googleReviews = [
  { name: "Jorge Diaz", text: "Best croissants in town!! Made by true frenchies. Service is always top notch. Great vibes by the staff and the owners. Prices are fair. Croissants tend to run out so don't show up too late in the day. They also have the best fries!", rating: 5 },
  { name: "Grace Adams", text: "Everything was delicious; the drinks, pastries, and food! The staff were friendly, enthusiastic, efficient, and knowledgeable. The energy was lively and welcoming.", rating: 5 },
  { name: "Sarai Heria", text: "A true Miami gem. I was charmed by the authenticity, the people, and the food. Truly warm service and an impeccable breakfast.", rating: 5 },
  { name: "Luca Torrens", text: "Perfect breakfast place! French toast was not too sweet or soggy. Atmosphere was amazing and intimate. Service was fast and wonderful.", rating: 5 },
  { name: "Rob G", text: "We discovered Cafe Croissant by accident and the food was incredible. Their signature croissant sandwich was flaky and delicious.", rating: 5 },
  { name: "Anna Feann", text: "The crepes and coffee are delicious. One of the rare places with convenient parking and a wonderful breakfast experience.", rating: 5 },
  { name: "Roberto Real Estate", text: "Looking for great breakfast? You've come to the right place! Amazing food quality, generous portions, and consistently delicious.", rating: 5 },
];

const initials = (n: string) => n.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase();

export function ReviewsCarousel() {
  const [i, setI] = useState(0);
  const [perView, setPerView] = useState(1);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const total = googleReviews.length;
  const max = Math.max(0, total - perView);
  const safeI = Math.min(i, max);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p >= max ? 0 : p + 1)), 6000);
    return () => clearInterval(t);
  }, [max]);

  const visible = googleReviews.slice(safeI, safeI + perView);

  return (
    <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-secondary/40 to-background overflow-hidden">
      <SectionTitle
        overline="Témoignages"
        title="Loved by Our Customers"
        subtitle="Authentic French flavors, cozy Miami brunch vibes, and unforgettable experiences."
      />

      <div className="flex items-center justify-center gap-2 mb-10">
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, k) => (
            <motion.span
              key={k}
              initial={{ scale: 0, rotate: -30 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: k * 0.08, type: "spring", stiffness: 200 }}
            >
              <Star className="w-6 h-6 fill-gold text-gold drop-shadow-[0_0_8px_rgba(212,175,55,0.6)]" />
            </motion.span>
          ))}
        </div>
        <span className="font-display text-xl ml-2">4.6</span>
        <span className="text-muted-foreground text-sm">· 581+ Google Reviews</span>
      </div>

      <div className="mx-auto max-w-7xl relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[280px]">
          <AnimatePresence mode="popLayout">
            {visible.map((r) => (
              <motion.article
                key={r.name + safeI}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="glass rounded-3xl p-7 shadow-soft hover-lift relative"
              >
                <Quote className="absolute top-5 right-5 w-8 h-8 text-gold/30" />
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-gold flex items-center justify-center font-display text-noir shadow-gold shrink-0">
                    {initials(r.name)}
                  </div>
                  <div>
                    <p className="font-display text-base">{r.name}</p>
                    <div className="flex gap-0.5 mt-0.5">
                      {Array.from({ length: r.rating }).map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="font-serif italic text-foreground/85 leading-relaxed text-base sm:text-lg">"{r.text}"</p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={() => setI((p) => Math.max(0, p - 1))}
            disabled={safeI === 0}
            aria-label="Previous reviews"
            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-gradient-gold hover:text-noir transition disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {Array.from({ length: max + 1 }).map((_, k) => (
              <button
                key={k}
                onClick={() => setI(k)}
                aria-label={`Go to slide ${k + 1}`}
                className={`h-2 rounded-full transition-all ${k === safeI ? "w-8 bg-gradient-gold" : "w-2 bg-border"}`}
              />
            ))}
          </div>
          <button
            onClick={() => setI((p) => Math.min(max, p + 1))}
            disabled={safeI >= max}
            aria-label="Next reviews"
            className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-gradient-gold hover:text-noir transition disabled:opacity-40 disabled:hover:bg-transparent"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
