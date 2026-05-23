import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import bakerImg from "@/assets/about-baker.jpg";
import interiorImg from "@/assets/cafe-interior.jpg";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle overline="Notre Histoire" title="A Café Built on Butter, Patience, and Love" />
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.img initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} src={bakerImg} alt="" className="rounded-3xl shadow-luxury aspect-[4/5] object-cover" />
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>Cafe Croissant was born from a simple obsession: making the best croissant in Miami. Our laminated dough rests for 36 hours. Our butter is European. Our hands are floured by 4am.</p>
            <p>What started as a single counter on Coral Way has become a beloved neighborhood haunt — a place where the espresso machine sings, regulars are greeted by name, and the smell of warm baguette signals the start of a good day.</p>
            <p>We are family-owned, family-friendly, and proud to bring authentic French baking traditions to the cozy, sun-drenched brunch culture of Miami.</p>
          </div>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-5 text-muted-foreground leading-relaxed">
            <h3 className="font-display text-3xl text-foreground">Our values</h3>
            <ul className="space-y-3">
              <li><span className="text-gold font-display">Fresh</span> — Baked the morning you taste it, never the day before.</li>
              <li><span className="text-gold font-display">Authentic</span> — Recipes learned in France, kept honest in Miami.</li>
              <li><span className="text-gold font-display">Warm</span> — Service should feel like coming home.</li>
              <li><span className="text-gold font-display">Generous</span> — Every plate, every coffee, every smile.</li>
            </ul>
          </div>
          <motion.img initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} src={interiorImg} alt="" className="order-1 lg:order-2 rounded-3xl shadow-luxury aspect-[4/3] object-cover" />
        </div>
      </div>
    </div>
  );
}
