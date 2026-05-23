import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export function ClickToCall() {
  return (
    <motion.a
      href="tel:+17867177212"
      aria-label="Call Cafe Croissant"
      initial={{ opacity: 0, scale: 0.5, y: 40 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 200, damping: 18 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-[60] group"
    >
      <span className="absolute inset-0 rounded-full bg-gold/40 animate-ping" />
      <span className="absolute inset-0 rounded-full bg-gold/20 animate-pulse" />

      <span className="relative flex items-center gap-2 bg-gradient-gold text-noir font-display rounded-full shadow-luxury animate-glow pl-4 pr-5 py-3 sm:pl-5 sm:pr-6 sm:py-4 hover:-translate-y-1 transition-transform">
        <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="hidden sm:inline text-base">Call Cafe Croissant</span>
        <span className="sm:hidden text-sm">Call</span>
      </span>
    </motion.a>
  );
}
