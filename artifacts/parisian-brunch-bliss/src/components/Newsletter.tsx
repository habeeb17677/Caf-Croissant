import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { subscribeToNewsletter } from "@/lib/brevo";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    const trimmed = email.trim();
    if (!trimmed) return toast.error("Please enter your email address.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return toast.error("Please enter a valid email address.");

    setLoading(true);
    try {
      const res = await subscribeToNewsletter({ email: trimmed, name: name.trim() || undefined });
      if (res.ok) {
        toast.success("Thank you for subscribing to Cafe Croissant updates & exclusive offers.");
        setSuccess(true);
        setEmail("");
        setName("");
      } else {
        toast.error(res.message || "Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-24 md:py-32 px-6 overflow-hidden bg-gradient-to-b from-secondary/40 via-background to-secondary/30">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[radial-gradient(circle_at_15%_30%,_var(--gold),_transparent_40%),radial-gradient(circle_at_85%_70%,_var(--gold),_transparent_40%)]" />
      <div className="relative mx-auto max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-script text-2xl text-gold mb-2">Restons en contact</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-5">
            Join the <span className="gold-text italic">Cafe Croissant</span> Newsletter
          </h2>
          <div className="h-px w-24 bg-gradient-gold mb-6 mx-auto" />
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
            Get fresh pastry updates, exclusive brunch specials, café news, and sweet offers delivered directly to your inbox.
          </p>

          <AnimatePresence mode="wait">
          {success ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="glass rounded-2xl p-8 md:p-10 shadow-luxury border border-gold/30 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                className="mx-auto w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold mb-5"
              >
                <Check className="w-8 h-8 text-noir" strokeWidth={3} />
              </motion.div>
              <h3 className="font-display text-2xl md:text-3xl mb-3">Merci beaucoup!</h3>
              <p className="text-foreground/80 mb-2">Thank you for subscribing to Cafe Croissant updates & exclusive offers.</p>
              <p className="text-sm text-muted-foreground italic">You're now part of our cozy French café newsletter community.</p>
              <button onClick={() => setSuccess(false)} className="mt-6 text-xs uppercase tracking-[0.25em] text-gold hover:text-gold/80 transition-colors">
                Subscribe another email
              </button>
            </motion.div>
          ) : (
          <motion.form key="form" onSubmit={onSubmit} initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass rounded-2xl p-6 md:p-8 shadow-soft space-y-4 border border-gold/20">
            <div>
              <label htmlFor="nl-name" className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Name (optional)</label>
              <input
                id="nl-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Marie Dubois"
                maxLength={100}
                className="w-full px-4 py-3 bg-background/60 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold focus:shadow-gold transition-all"
              />
            </div>
            <div>
              <label htmlFor="nl-email" className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Email address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gold pointer-events-none" />
                <input
                  id="nl-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  maxLength={255}
                  className="w-full pl-11 pr-4 py-3 bg-background/60 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold focus:shadow-gold transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="relative w-full px-6 py-4 bg-gradient-gold text-noir font-display text-lg rounded-xl shadow-gold hover:-translate-y-0.5 hover:shadow-luxury transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 overflow-hidden group"
            >
              <span className="absolute inset-0 bg-white/20 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" /> Subscribing…
                  </motion.span>
                ) : success ? (
                  <motion.span key="s" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                    <Check className="w-5 h-5" /> Subscribed!
                  </motion.span>
                ) : (
                  <motion.span key="d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Subscribe
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <p className="text-xs text-muted-foreground text-center">
              No spam, ever. Unsubscribe anytime. We respect your privacy.
            </p>
          </motion.form>
          )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
