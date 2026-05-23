import { motion } from "framer-motion";

export function SectionTitle({ overline, title, subtitle, center = true }: { overline?: string; title: string; subtitle?: string; center?: boolean; }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className={`mb-12 ${center ? "text-center mx-auto" : ""} max-w-3xl`}
    >
      {overline && (
        <p className="font-script text-2xl text-gold mb-2">{overline}</p>
      )}
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">{subtitle}</p>}
      <div className={`mt-6 h-px w-24 bg-gradient-gold ${center ? "mx-auto" : ""}`} />
    </motion.div>
  );
}
