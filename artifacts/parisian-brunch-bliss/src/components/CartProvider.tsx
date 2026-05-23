import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { MenuItem } from "@/data/menu";

export type CartLine = MenuItem & { qty: number };

type CartCtx = {
  items: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (item: MenuItem, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
};

const Ctx = createContext<CartCtx | null>(null);

export const DELIVERY_FEE = 3.99;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);

  const add = useCallback((item: MenuItem, qty = 1) => {
    setItems((curr) => {
      const found = curr.find((c) => c.id === item.id);
      if (found) return curr.map((c) => (c.id === item.id ? { ...c, qty: c.qty + qty } : c));
      return [...curr, { ...item, qty }];
    });
  }, []);

  const remove = useCallback((id: string) => setItems((c) => c.filter((i) => i.id !== id)), []);
  const setQty = useCallback(
    (id: string, qty: number) =>
      setItems((c) =>
        qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i)),
      ),
    [],
  );
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((a, b) => a + b.qty, 0);
  const subtotal = items.reduce((a, b) => a + b.qty * b.price, 0);

  return (
    <Ctx.Provider
      value={{
        items,
        isOpen,
        open: () => setOpen(true),
        close: () => setOpen(false),
        add,
        remove,
        setQty,
        clear,
        count,
        subtotal,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
