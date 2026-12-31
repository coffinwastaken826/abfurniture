'use client';
import Link from 'next/link';
import { money } from '@/lib/site';
import { useCart } from './CartProvider';
export default function ProductCard({ p }) {
  const cart = useCart();
  const off = p.regular ? Math.round((1 - p.price / p.regular) * 100) : 0;
  return (
    <article className="card">
      <Link className="thumb" href={`/product/${p.slug}/`}>
        <img src={p.img} alt={p.alt || p.name} width="720" height="540" loading="lazy" decoding="async" />
        {off > 0 && <span className="badge">-{off}%</span>}
      </Link>
      <div className="body">
        <h3><Link href={`/product/${p.slug}/`}>{p.name}</Link></h3>
        <div className="price">
          {p.price > 0 ? <>{p.regular && <del>{money(p.regular)}</del>}{p.range ? `${money(p.range[0])} – ${money(p.range[1])}` : money(p.price)}</> : 'Price on request'}
        </div>
        <div className="actions">
          <button className="add-btn" onClick={() => cart.add(p)}>Add to Basket</button>
          <Link className="view-btn" href={`/product/${p.slug}/`}>View</Link>
        </div>
      </div>
    </article>
  );
}
