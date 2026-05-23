import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { CheckCircle2, Banknote, Wallet, Plus, Minus, Trash2 } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart, DELIVERY_FEE } from "./CartProvider";

const SERVICE_ID = "service_a717okz";
const TEMPLATE_ID = "template_n26qnhi";
const PUBLIC_KEY = "wS4gCnkHYbtzK7Sqv";

type Pay = "cash" | "bank";

export function CheckoutForm() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "", message: "" });
  const [pay, setPay] = useState<Pay>("cash");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const total = items.length ? subtotal + DELIVERY_FEE : 0;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) { toast.error("Your cart is empty."); return; }
    setLoading(true);
    try {
      const orderText = items.map((i) => `${i.qty} × ${i.name} ($${(i.price * i.qty).toFixed(2)})`).join("\n");
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        ...form,
        order: orderText,
        total: `$${total.toFixed(2)}`,
        payment_method: pay === "cash" ? "Cash on Delivery" : "Bank Transfer After Delivery",
        type: "Order",
      }, { publicKey: PUBLIC_KEY });
      setSuccess(true);
      clear();
    } catch (err) {
      console.error(err);
      toast.error("Order failed. Please call us: +1 786-717-7212");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-5 gap-8">
      {/* Form */}
      <form onSubmit={onSubmit} className="lg:col-span-3 space-y-6">
        <div className="glass rounded-3xl p-8 space-y-4">
          <h3 className="font-display text-2xl mb-2">Delivery Details</h3>
          {[
            { k: "name", l: "Full Name", t: "text" },
            { k: "phone", l: "Phone Number", t: "tel" },
            { k: "email", l: "Email Address", t: "email" },
            { k: "address", l: "Delivery Address", t: "text" },
          ].map((f) => (
            <label key={f.k} className="block">
              <span className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">{f.l}</span>
              <input
                required
                type={f.t}
                value={(form as Record<string, string>)[f.k]}
                onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-gold focus:shadow-gold focus:outline-none transition-all"
              />
            </label>
          ))}
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">Additional Instructions</span>
            <textarea
              rows={3}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-gold focus:shadow-gold focus:outline-none transition-all resize-none"
            />
          </label>
        </div>

        <div className="glass rounded-3xl p-8">
          <h3 className="font-display text-2xl mb-4">Payment Method</h3>
          <p className="text-sm text-muted-foreground mb-4">Pay only after your order is delivered.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {([
              { id: "cash", label: "Cash on Delivery", desc: "Pay the driver in cash", Icon: Wallet },
              { id: "bank", label: "Bank Transfer", desc: "Transfer after delivery", Icon: Banknote },
            ] as const).map(({ id, label, desc, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setPay(id)}
                className={`text-left p-5 rounded-2xl border-2 transition-all ${
                  pay === id
                    ? "border-gold bg-gradient-to-br from-gold/10 to-transparent shadow-gold"
                    : "border-border hover:border-gold/50"
                }`}
              >
                <Icon className={`w-6 h-6 mb-2 ${pay === id ? "text-gold" : "text-muted-foreground"}`} />
                <p className="font-display text-lg">{label}</p>
                <p className="text-xs text-muted-foreground mt-1">{desc}</p>
              </button>
            ))}
          </div>
          <AnimatePresence>
            {pay === "bank" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-5 p-5 rounded-xl bg-secondary/60 border border-gold/30 space-y-2 text-sm">
                  <p className="text-gold font-medium">Payment will only be made after your order has been successfully delivered.</p>
                  <div className="grid sm:grid-cols-3 gap-3 pt-2 text-muted-foreground">
                    <div><span className="block text-xs uppercase tracking-widest">Bank Name</span><span className="text-foreground">Chase Bank</span></div>
                    <div><span className="block text-xs uppercase tracking-widest">Account Name</span><span className="text-foreground">Cafe Croissant LLC</span></div>
                    <div><span className="block text-xs uppercase tracking-widest">Account Number</span><span className="text-foreground">**** **** 1684</span></div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          disabled={loading || !items.length}
          className="w-full py-5 bg-gradient-gold text-noir font-display text-xl rounded-full shadow-gold animate-glow hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Placing Order…" : `Place Order — $${total.toFixed(2)}`}
        </button>
      </form>

      {/* Summary */}
      <aside className="lg:col-span-2">
        <div className="sticky top-28 glass rounded-3xl p-8 space-y-4">
          <h3 className="font-display text-2xl">Order Summary</h3>
          {items.length === 0 ? (
            <p className="text-muted-foreground text-sm">Your cart is empty. <Link to="/menu" className="text-gold underline">Browse the menu</Link>.</p>
          ) : (
            <ul className="divide-y divide-border">
              {items.map((it) => (
                <li key={it.id} className="py-3 flex gap-3 items-center">
                  <img src={it.image} alt={it.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm truncate">{it.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="inline-flex items-center border border-border rounded-full">
                        <button type="button" onClick={() => setQty(it.id, it.qty - 1)} className="p-1"><Minus className="w-3 h-3" /></button>
                        <span className="px-2 text-xs">{it.qty}</span>
                        <button type="button" onClick={() => setQty(it.id, it.qty + 1)} className="p-1"><Plus className="w-3 h-3" /></button>
                      </div>
                      <button type="button" onClick={() => remove(it.id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                  <span className="text-sm gold-text font-medium">${(it.price * it.qty).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="border-t border-border pt-4 space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-muted-foreground"><span>Delivery fee</span><span>${items.length ? DELIVERY_FEE.toFixed(2) : "0.00"}</span></div>
            <div className="flex justify-between font-display text-xl pt-2"><span>Total</span><span className="gold-text">${total.toFixed(2)}</span></div>
            <p className="text-xs text-muted-foreground pt-2">Estimated delivery: <span className="text-foreground">30–45 min</span></p>
          </div>
        </div>
      </aside>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-noir/70 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }} animate={{ scale: 1, y: 0 }}
              className="glass rounded-3xl p-10 max-w-md text-center shadow-luxury"
            >
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 12 }}
                className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-gold flex items-center justify-center shadow-gold"
              >
                <CheckCircle2 className="w-10 h-10 text-noir" />
              </motion.div>
              <h3 className="font-display text-3xl mb-2">Merci!</h3>
              <p className="text-muted-foreground mb-6">
                Thank you! Your order has been received and will be prepared fresh for delivery.
              </p>
              <Link to="/" onClick={() => setSuccess(false)} className="inline-block px-6 py-3 bg-noir text-cream rounded-full font-medium hover:bg-gradient-gold hover:text-noir transition">
                Return Home
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
