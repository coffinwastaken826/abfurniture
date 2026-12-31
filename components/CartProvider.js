'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { money, waLink } from '@/lib/site';
const Ctx = createContext(null);
export const useCart = () => useContext(Ctx);
export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem('ab-cart') || '[]')); } catch {} }, []);
  useEffect(() => { localStorage.setItem('ab-cart', JSON.stringify(items)); }, [items]);
  const add = (p, qty = 1) => {
    setItems(prev => {
      const f = prev.find(i => i.slug === p.slug);
      return f ? prev.map(i => i.slug === p.slug ? { ...i, qty: i.qty + qty } : i)
               : [...prev, { slug: p.slug, name: p.name, price: p.price, img: p.img, alt: p.alt || p.name, qty }];
    });
    setOpen(true);
  };
  const remove = (slug) => setItems(prev => prev.filter(i => i.slug !== slug));
  const setQty = (slug, qty) => setItems(prev => qty < 1 ? prev.filter(i => i.slug !== slug) : prev.map(i => i.slug === slug ? { ...i, qty } : i));
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);
  const orderMsg = () => 'Hello AB Furniture, I would like to order:\n' +
    items.map(i => `• ${i.name} x${i.qty} — ${money(i.price * i.qty)}`).join('\n') +
    `\nTotal: ${money(total)}\nCash on delivery please.`;
  return (
    <Ctx.Provider value={{ items, add, remove, setQty, total, count, open, setOpen, orderMsg }}>
      {children}
      {open && <>
        <div className="drawer-bg" onClick={() => setOpen(false)} />
        <aside className="drawer" aria-label="Shopping basket">
          <h2>Your Basket ({count})</h2>
          {items.length === 0 ? <p>Your basket is empty.</p> : items.map(i => (
            <div className="cart-item" key={i.slug}>
              <img src={i.img} alt={i.alt || i.name} width="152" height="120" loading="lazy" />
              <div style={{flex:1}}>
                <strong>{i.name}</strong>
                <div>{money(i.price)} × {i.qty} = <strong>{money(i.price * i.qty)}</strong></div>
                <button onClick={() => setQty(i.slug, i.qty - 1)}>−</button>{' '}
                <button onClick={() => setQty(i.slug, i.qty + 1)}>+</button>{' '}
                <button onClick={() => remove(i.slug)}>Remove</button>
              </div>
            </div>
          ))}
          {items.length > 0 && <>
            <p style={{fontSize:'1.15rem'}}>Total: <strong>{money(total)}</strong><br/><small>Cash on delivery available. Inspect before you pay.</small></p>
            <a className="btn brass" style={{display:'block',textAlign:'center',marginBottom:10}} href={waLink(orderMsg())} target="_blank" rel="noreferrer">Order on WhatsApp</a>
            <Link className="btn ghost" style={{display:'block',textAlign:'center'}} href="/checkout/" onClick={() => setOpen(false)}>Checkout</Link>
          </>}
          <button className="btn ghost" style={{marginTop:16}} onClick={() => setOpen(false)}>Continue shopping</button>
        </aside>
      </>}
    </Ctx.Provider>
  );
}
