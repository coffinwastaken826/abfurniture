'use client';
import { useState } from 'react';
import { money, waLink } from '@/lib/site';
import { useCart } from './CartProvider';
export default function ProductActions({ p }) {
  const cart = useCart();
  const [qty, setQty] = useState(1);
  const msg = `Hello AB Furniture, I would like to order:\n• ${p.name} x${qty}${p.price ? ` — ${money(p.price * qty)}` : ''}\nCash on delivery please.`;
  return (<>
    <div className="qty">
      <button aria-label="Decrease quantity" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
      <strong>{qty}</strong>
      <button aria-label="Increase quantity" onClick={() => setQty(qty + 1)}>+</button>
    </div>
    <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
      <button className="btn" onClick={() => cart.add(p, qty)}>Add to Basket</button>
      <a className="btn brass" href={waLink(msg)} target="_blank" rel="noreferrer">Order on WhatsApp</a>
    </div>
    <p><small>Cash on delivery available. Inspect your furniture at your door before paying.</small></p>
  </>);
}
