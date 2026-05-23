import { motion } from "framer-motion";

const items = ["🥐", "☕", "🥖", "🧁", "🥐"];

export function FloatingDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((emoji, i) => (
        <motion.span
          key={i}
          className="absolute text-3xl md:text-4xl opacity-20"
          style={{
            left: `${10 + i * 20}%`,
            top: `${15 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -5, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          {emoji}
        </motion.span>
      ))}
    </div>
  );
}
