'use client';
import { useState } from 'react';
import { useCart } from '@/components/CartProvider';
import { money, waLink, SITE } from '@/lib/site';
export default function Checkout() {
  const cart = useCart();
  const [f, setF] = useState({ name: '', phone: '', address: '', notes: '' });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const msg = `Hello AB Furniture, I would like to place an order:\n` +
      cart.items.map(i => `• ${i.name} x${i.qty} — ${money(i.price * i.qty)}`).join('\n') +
      `\nTotal: ${money(cart.total)} (cash on delivery)\nName: ${f.name}\nPhone: ${f.phone}\nDelivery address: ${f.address}` +
      (f.notes ? `\nNotes: ${f.notes}` : '');
    window.open(waLink(msg), '_blank');
  };
  return (<>
    <section className="page-hero"><div className="wrap"><h1>Checkout</h1>
    <p>Cash on delivery: inspect your furniture at your door before paying. Your order is confirmed on WhatsApp.</p></div></section>
    <section className="block"><div className="wrap">
      {cart.items.length === 0 ? <p>Your basket is empty.</p> : <>
        {cart.items.map(i => <p key={i.slug}>{i.name} × {i.qty} — <strong>{money(i.price * i.qty)}</strong></p>)}
        <p style={{fontSize:'1.25rem'}}>Total: <strong>{money(cart.total)}</strong></p>
        <form className="order" onSubmit={submit}>
          <input required placeholder="Full name" value={f.name} onChange={set('name')} />
          <input required placeholder="Phone number" value={f.phone} onChange={set('phone')} />
          <textarea required placeholder="Delivery address including postcode" rows={3} value={f.address} onChange={set('address')} />
          <textarea placeholder="Notes (optional)" rows={2} value={f.notes} onChange={set('notes')} />
          <button className="btn brass" type="submit">Place Order on WhatsApp</button>
          <small>Prefer to talk? Call {SITE.phoneDisplay}.</small>
        </form>
      </>}
    </div></section>
  </>);
}
