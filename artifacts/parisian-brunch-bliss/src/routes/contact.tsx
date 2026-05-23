import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle overline="Contact" title="Come Say Bonjour" subtitle="We'd love to bake you a morning." />

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass rounded-3xl p-8 space-y-6"
          >
            <Detail Icon={MapPin} label="Address">1684 Coral Way<br />Miami, FL 33145</Detail>
            <Detail Icon={Phone} label="Phone"><a href="tel:+17867177212" className="hover:text-gold">+1 786-717-7212</a></Detail>
            <Detail Icon={Mail} label="Email"><a href="mailto:hello@cafecroissant.com" className="hover:text-gold">hello@cafecroissant.com</a></Detail>
            <Detail Icon={Clock} label="Opening Hours">
              Mon – Thu · 7:00 AM – 7:00 PM<br />
              Fri – Sat · until 9:00 PM<br />
              Sun · 8:00 AM – 6:00 PM
            </Detail>
            <div className="pt-2">
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Follow us</p>
              <div className="flex gap-3">
                {[Instagram, Facebook, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="p-3 rounded-full border border-border hover:border-gold hover:text-gold hover:shadow-gold transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-luxury min-h-[400px]"
          >
            <iframe
              title="Cafe Croissant Location"
              src="https://www.google.com/maps?q=1684+Coral+Way,+Miami,+FL+33145&output=embed"
              className="w-full h-full min-h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Detail({ Icon, label, children }: { Icon: React.ComponentType<{ className?: string }>; label: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center shrink-0 shadow-gold">
        <Icon className="w-5 h-5 text-noir" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">{label}</p>
        <p className="font-display text-lg text-foreground">{children}</p>
      </div>
    </div>
  );
}
