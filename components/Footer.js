import Link from 'next/link';
import { SITE, waLink } from '@/lib/site';
export default function Footer() {
  return (<>
    <footer className="site">
      <div className="foot-grid">
        <div><h3>AB Furniture</h3>
          <p>Velvet and fabric sofas, beds, mirrored wardrobes and bedroom furniture, delivered nationwide across the UK.</p>
          <p>{SITE.address}</p></div>
        <div><h3>Shop</h3>
          <Link href="/shop/">All Furniture</Link><Link href="/category/sofas/">Sofas</Link>
          <Link href="/category/beds/">Beds</Link><Link href="/category/wardrobes/">Wardrobes</Link>
          <Link href="/category/sofa-beds/">Sofa Beds</Link><Link href="/sale/">Sale Items</Link></div>
        <div><h3>Customer Care</h3>
          <Link href="/delivery-policy/">Delivery Policy</Link><Link href="/returns-policy/">Returns Policy</Link>
          <Link href="/shipping-returns/">Shipping &amp; Returns</Link><Link href="/terms-and-conditions/">Terms &amp; Conditions</Link>
          <Link href="/privacy-policy/">Privacy Policy</Link></div>
        <div><h3>Contact</h3>
          <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <a href={waLink('Hello AB Furniture, I have a question about a product.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
          <Link href="/contact-us/">Contact Us</Link><Link href="/about-us/">About Us</Link></div>
      </div>
      <div className="foot-base">© {new Date().getFullYear()} AB Furniture. All rights reserved.</div>
    </footer>
    <a className="wa-float" aria-label="Chat on WhatsApp" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">✆</a>
  </>);
}
