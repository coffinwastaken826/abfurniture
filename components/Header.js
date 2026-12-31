'use client';
import { useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/site';
import { useCart } from './CartProvider';
const links = [['Home','/'],['Shop','/shop/'],['Sofas','/category/sofas/'],['Beds','/category/beds/'],['Wardrobes','/category/wardrobes/'],['Sale','/sale/'],['About','/about-us/'],['Contact','/contact-us/']];
export default function Header() {
  const [open, setOpen] = useState(false);
  const cart = useCart();
  return (<>
    <div className="topbar"><div className="wrap">
      <span>UK nationwide delivery · Cash on delivery</span>
      <span>Call / WhatsApp <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></span>
    </div></div>
    <header className="site floating-nav"><nav className="nav">
      <Link className="logo" href="/">AB <span>Furniture</span></Link>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      <div className={`nav-links${open ? ' open' : ''}`}>
        {links.map(([t, h]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
      </div>
      <a className="nav-phone" href={SITE.phoneHref} aria-label={`Call AB Furniture on ${SITE.phoneDisplay}`}>{SITE.phoneDisplay}</a>
      <Link className="nav-search" href="/shop/" aria-label="Search furniture">Search</Link>
      <button className="cart-btn" onClick={() => cart.setOpen(true)}>Basket ({cart.count})</button>
    </nav></header>
  </>);
}
