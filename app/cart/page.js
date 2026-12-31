'use client';
import Link from 'next/link';
import { useCart } from '@/components/CartProvider';
import { money, waLink } from '@/lib/site';
export default function Cart() {
  const cart = useCart();
  return (<>
    <section className="page-hero"><div className="wrap"><h1>Your Basket</h1></div></section>
    <section className="block"><div className="wrap">
      {cart.items.length === 0 ? <p>Your basket is empty. <Link href="/shop/" style={{fontWeight:700,color:'var(--brass)'}}>Browse furniture</Link></p>
      : <>
        {cart.items.map(i => <div className="cart-item" key={i.slug}>
          <img src={i.img} alt={i.alt || i.name} width="152" height="120" loading="lazy" />
          <div style={{flex:1}}><strong>{i.name}</strong>
            <div>{money(i.price)} × {i.qty} = <strong>{money(i.price * i.qty)}</strong></div>
            <button onClick={() => cart.setQty(i.slug, i.qty - 1)}>−</button>{' '}
            <button onClick={() => cart.setQty(i.slug, i.qty + 1)}>+</button>{' '}
            <button onClick={() => cart.remove(i.slug)}>Remove</button></div>
        </div>)}
        <p style={{fontSize:'1.25rem'}}>Total: <strong>{money(cart.total)}</strong></p>
        <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
          <a className="btn brass" href={waLink(cart.orderMsg())} target="_blank" rel="noreferrer">Order on WhatsApp</a>
          <Link className="btn" href="/checkout/">Checkout</Link>
        </div>
      </>}
    </div></section>
  </>);
}
