import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import interiorImg from "@/assets/cafe-interior.jpg";
import { ReservationForm } from "@/components/ReservationForm";
import { Clock } from "lucide-react";

export const Route = createFileRoute("/reservations")({
  component: ReservationsPage,
});

const hours = [
  { day: "Mon – Thu", time: "7:00 AM – 7:00 PM" },
  { day: "Friday", time: "7:00 AM – 9:00 PM" },
  { day: "Saturday", time: "8:00 AM – 9:00 PM" },
  { day: "Sunday", time: "8:00 AM – 6:00 PM" },
];

function ReservationsPage() {
  return (
    <div className="pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <p className="font-script text-2xl text-gold mb-2">Réservations</p>
          <h1 className="font-display text-5xl md:text-6xl mb-6">Save your seat at the table.</h1>
          <div className="h-px w-24 bg-gradient-gold mb-6" />
          <p className="text-muted-foreground text-lg leading-relaxed mb-8">
            Whether it's a slow Sunday brunch, a quiet morning with a book, or a celebration with the people you love most — we'll have your table ready, your espresso pulled, and your croissant warm.
          </p>
          <div className="rounded-3xl overflow-hidden mb-8 shadow-luxury aspect-[4/3]">
            <img src={interiorImg} alt="Café interior" className="w-full h-full object-cover" loading="lazy" />
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-display text-xl mb-4 flex items-center gap-2"><Clock className="w-5 h-5 text-gold" /> Opening Hours</h3>
            <ul className="space-y-2 text-sm">
              {hours.map((h) => (
                <li key={h.day} className="flex justify-between border-b border-border/40 pb-2 last:border-0">
                  <span className="text-muted-foreground">{h.day}</span>
                  <span className="font-medium">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div>
          <ReservationForm />
        </div>
      </div>
    </div>
  );
}
