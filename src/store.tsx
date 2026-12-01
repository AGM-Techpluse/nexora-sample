import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { Product } from './data';

export type CartLine = { productId: string; qty: number; variant: string };
type Store = {
  cart: CartLine[]; wishlist: string[]; user: { name: string; email: string } | null;
  orders: { id: string; date: string; total: number; status: string; items: CartLine[] }[];
  add: (product: Product, variant?: string) => void; changeQty: (id: string, qty: number) => void;
  remove: (id: string) => void; toggleWish: (id: string) => void; signIn: (name: string, email: string) => void;
  signOut: () => void; placeOrder: (total?: number) => string; cartCount: number; subtotal: number;
};
const read = <T,>(key: string, fallback: T): T => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) as T : fallback; } catch { return fallback; } };
const StoreContext = createContext<Store | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>(() => read('nx-cart', []));
  const [wishlist, setWishlist] = useState<string[]>(() => read('nx-wishlist', []));
  const [user, setUser] = useState<Store['user']>(() => read('nx-user', null));
  const [orders, setOrders] = useState<Store['orders']>(() => read('nx-orders', []));
  const updateCart = useCallback((next: CartLine[]) => { setCart(next); localStorage.setItem('nx-cart', JSON.stringify(next)); }, []);
  const add = useCallback((product: Product, variant = product.colorName) => {
    const next = [...read<CartLine[]>('nx-cart', [])]; const found = next.find(x => x.productId === product.id && x.variant === variant);
    if (found) found.qty += 1; else next.push({ productId: product.id, qty: 1, variant }); updateCart(next);
  }, [updateCart]);
  const changeQty = useCallback((id: string, qty: number) => updateCart(cart.map(x => x.productId === id ? { ...x, qty: Math.max(1, qty) } : x)), [cart, updateCart]);
  const remove = useCallback((id: string) => updateCart(cart.filter(x => x.productId !== id)), [cart, updateCart]);
  const toggleWish = useCallback((id: string) => { const next = wishlist.includes(id) ? wishlist.filter(x => x !== id) : [...wishlist, id]; setWishlist(next); localStorage.setItem('nx-wishlist', JSON.stringify(next)); }, [wishlist]);
  const signIn = useCallback((name: string, email: string) => { const next = { name, email }; setUser(next); localStorage.setItem('nx-user', JSON.stringify(next)); }, []);
  const signOut = useCallback(() => { setUser(null); localStorage.removeItem('nx-user'); }, []);
  const placeOrder = useCallback((finalTotal?: number) => {
    const id = `NX-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    const next = [{ id, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), total: finalTotal ?? cart.reduce((s, line) => s + (({ 'p01': 489, 'p02': 529, 'p03': 349, 'p04': 279, 'p05': 199, 'p06': 89 }[line.productId] ?? 0) * line.qty), 0), status: 'Processing', items: cart }, ...orders];
    setOrders(next); localStorage.setItem('nx-orders', JSON.stringify(next)); localStorage.removeItem('nx-promo'); updateCart([]); return id;
  }, [cart, orders, updateCart]);
  const subtotal = useMemo(() => cart.reduce((s, line) => s + (({ 'p01': 489, 'p02': 529, 'p03': 349, 'p04': 279, 'p05': 199, 'p06': 89 }[line.productId] ?? 0) * line.qty), 0), [cart]);
  const value = useMemo(() => ({ cart, wishlist, user, orders, add, changeQty, remove, toggleWish, signIn, signOut, placeOrder, subtotal, cartCount: cart.reduce((n, x) => n + x.qty, 0) }), [cart, wishlist, user, orders, add, changeQty, remove, toggleWish, signIn, signOut, placeOrder, subtotal]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => { const value = useContext(StoreContext); if (!value) throw new Error('useStore must be used within StoreProvider'); return value; };
