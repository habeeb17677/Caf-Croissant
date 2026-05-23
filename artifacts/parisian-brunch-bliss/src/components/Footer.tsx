import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from "lucide-react";

function TikTokIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43V8.9a8.16 8.16 0 0 0 4.77 1.52V7a4.85 4.85 0 0 1-1.84-.31Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-noir text-cream pt-20 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none bg-[radial-gradient(circle_at_20%_20%,_var(--gold),_transparent_40%),radial-gradient(circle_at_80%_80%,_var(--gold),_transparent_40%)]" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
        <div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-script text-4xl text-gold">Café</span>
            <span className="font-display text-xl tracking-[0.25em] uppercase">Croissant</span>
          </div>
          <p className="text-cream/70 text-sm leading-relaxed mb-6">
            An authentic French café in the heart of Miami. Baked with love every morning.
          </p>
          <div className="flex gap-3">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Twitter, label: "Twitter" },
              { Icon: TikTokIcon, label: "TikTok" },
            ].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label} className="p-2 rounded-full border border-cream/20 hover:border-gold hover:text-gold hover:shadow-gold transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Quick Links</h4>
          <ul className="space-y-2 text-sm text-cream/80">
            <li><Link to="/menu" className="hover:text-gold transition-colors">Menu</Link></li>
            <li><Link to="/reservations" className="hover:text-gold transition-colors">Reservations</Link></li>
            <li><Link to="/order" className="hover:text-gold transition-colors">Order Online</Link></li>
            <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-gold">Visit Us</h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" /><span>1684 Coral Way, Miami, FL 33145</span></li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-gold shrink-0" /><span>+1 786-717-7212</span></li>
            <li className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-gold shrink-0" /><span>hello@cafecroissant.com</span></li>
          </ul>
        </div>
      </div>

      <div className="relative mt-16 pt-8 border-t border-cream/10 text-center text-xs text-cream/60">
        <p>© {new Date().getFullYear()} Café Croissant. Made with <span className="text-gold">♥</span> in Miami.</p>
      </div>
    </footer>
  );
}
