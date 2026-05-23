import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { gallery } from "@/data/reviews";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/gallery")({
  component: GalleryPage,
});

function GalleryPage() {
  const [lightbox, setLightbox] = useState<string | null>(null);
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle overline="Galerie" title="Moments at Cafe Croissant" />
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4">
          {gallery.map((src, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              onClick={() => setLightbox(src)}
              className="mb-4 block w-full break-inside-avoid rounded-2xl overflow-hidden group relative shadow-soft"
            >
              <img src={src} alt="" loading="lazy" className="w-full h-auto transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-noir/0 group-hover:bg-noir/30 transition-colors" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-[80] bg-noir/90 backdrop-blur-md flex items-center justify-center p-6"
          >
            <button onClick={() => setLightbox(null)} className="absolute top-6 right-6 text-cream p-2 hover:text-gold"><X className="w-6 h-6" /></button>
            <motion.img initial={{ scale: 0.9 }} animate={{ scale: 1 }} src={lightbox} alt="" className="max-w-full max-h-full rounded-xl shadow-luxury" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
