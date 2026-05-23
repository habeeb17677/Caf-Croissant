import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useCart, DELIVERY_FEE } from "./CartProvider";

export function CartDrawer() {
  const { isOpen, close, items, setQty, remove, subtotal } = useCart();
  const total = items.length ? subtotal + DELIVERY_FEE : 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 bg-noir/60 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[420px] bg-background z-[70] shadow-luxury flex flex-col"
          >
            <header className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="font-display text-2xl">Your Order</h2>
              <button onClick={close} className="p-2 hover:bg-secondary rounded-full" aria-label="Close cart"><X className="w-5 h-5" /></button>
            </header>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground/40 mb-4" />
                  <p className="font-display text-xl mb-2">Your cart is empty</p>
                  <p className="text-sm text-muted-foreground">Add some French delights to get started.</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => (
                    <motion.li key={it.id} layout className="flex gap-3 p-3 rounded-xl bg-card border border-border/60">
                      <img src={it.image} alt={it.name} className="w-20 h-20 object-cover rounded-lg" />
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between gap-2">
                          <h3 className="font-display text-base truncate">{it.name}</h3>
                          <button onClick={() => remove(it.id)} className="text-muted-foreground hover:text-destructive" aria-label="Remove"><Trash2 className="w-4 h-4" /></button>
                        </div>
                        <p className="text-sm gold-text font-medium mt-1">${(it.price * it.qty).toFixed(2)}</p>
                        <div className="mt-2 inline-flex items-center border border-border rounded-full">
                          <button onClick={() => setQty(it.id, it.qty - 1)} className="p-1.5"><Minus className="w-3 h-3" /></button>
                          <span className="px-2 text-sm tabular-nums">{it.qty}</span>
                          <button onClick={() => setQty(it.id, it.qty + 1)} className="p-1.5"><Plus className="w-3 h-3" /></button>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="p-6 border-t border-border space-y-3">
                <div className="flex justify-between text-sm text-muted-foreground"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm text-muted-foreground"><span>Delivery fee</span><span>${DELIVERY_FEE.toFixed(2)}</span></div>
                <div className="flex justify-between font-display text-xl"><span>Total</span><span className="gold-text">${total.toFixed(2)}</span></div>
                <Link
                  to="/order"
                  onClick={close}
                  className="block w-full text-center py-3 bg-gradient-gold text-noir font-semibold rounded-full shadow-gold hover:opacity-95 transition"
                >
                  Checkout
                </Link>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
