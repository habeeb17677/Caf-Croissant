import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { SectionTitle } from "./SectionTitle";

const faqs = [
  { q: "Do I need a reservation?", a: "Reservations are recommended during weekends and brunch hours for the best experience." },
  { q: "Do you offer delivery?", a: "Yes! We offer delivery across selected Miami areas." },
  { q: "When do I pay for online orders?", a: "Payment is made after delivery through Cash on Delivery or Bank Transfer After Delivery." },
  { q: "Are your pastries baked fresh daily?", a: "Absolutely. Our croissants and pastries are baked fresh every morning." },
  { q: "Do you offer vegetarian options?", a: "Yes, we offer several vegetarian-friendly breakfast and brunch options." },
  { q: "Can I reserve for large groups?", a: "Yes! Please contact us directly for large party reservations." },
  { q: "What are your opening hours?", a: "We are open daily and close at 2 PM." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="py-24 md:py-32 px-6 bg-gradient-to-b from-background to-secondary/30">
      <SectionTitle
        overline="FAQ"
        title="Frequently Asked Questions"
        subtitle="Everything you need to know before visiting Cafe Croissant."
      />
      <div className="mx-auto max-w-3xl space-y-4">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`glass rounded-2xl overflow-hidden shadow-soft transition-shadow ${isOpen ? "shadow-gold" : "hover:shadow-gold"}`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left"
                aria-expanded={isOpen}
              >
                <span className="font-display text-lg sm:text-xl text-foreground">{f.q}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="shrink-0 w-9 h-9 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold"
                >
                  <Plus className="w-4 h-4 text-noir" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 sm:px-7 pb-6 text-muted-foreground leading-relaxed font-serif text-base sm:text-lg">
                      {f.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
