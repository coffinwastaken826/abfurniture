import { notFound } from 'next/navigation';
import Link from 'next/link';
import products from '@/lib/data/products-index.json';
import details from '@/lib/data/product-details.json';
import categories from '@/lib/data/categories.json';
import { SITE, money } from '@/lib/site';
import Gallery from '@/components/Gallery';
import ProductActions from '@/components/ProductActions';
import ProductCard from '@/components/ProductCard';
const bySlug = Object.fromEntries(products.map(p => [p.slug, p]));
// ISR: no product pages at build time; each generates on first visit and caches.
export const revalidate = 86400;
export const dynamicParams = true;
export function generateStaticParams() { return []; }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) return {};
  const d = details[slug];
  const desc = (d?.short || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 155);
  return { title: p.name, description: desc || `${p.name} at AB Furniture. UK delivery, cash on delivery.`,
    alternates: { canonical: `/product/${slug}/` },
    openGraph: { title: p.name, images: [{ url: p.img }] } };
}
export default async function Product({ params }) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) notFound();
  const d = details[slug] || {};
  const off = p.regular ? Math.round((1 - p.price / p.regular) * 100) : 0;
  const related = products.filter(x => x.slug !== slug && x.cats.some(c => p.cats.includes(c))).slice(0, 4);
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name,
    image: SITE.url + p.img, description: (d.short || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
    brand: { '@type': 'Brand', name: 'AB Furniture' },
    ...(p.price > 0 ? { offers: { '@type': 'Offer', url: `${SITE.url}/product/${slug}/`, priceCurrency: 'GBP',
      price: p.price, availability: p.stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: 'AB Furniture' } } } : {}) };
  return (<div className="wrap">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <p style={{paddingTop:22}}><Link href="/shop/">Shop</Link>
      {p.cats[0] && <> / <Link href={`/category/${p.cats[0]}/`}>{categories.find(c => c.slug === p.cats[0])?.name || p.cats[0]}</Link></>}
    </p>
    <div className="product-grid">
      <Gallery main={p.img} alt={p.alt} gallery={d.gallery} />
      <div>
        <h1 style={{marginTop:0}}>{p.name}</h1>
        <div className="price" style={{fontSize:'1.7rem'}}>
          {p.price > 0 ? <>{p.regular && <del>{money(p.regular)}</del>}{p.range ? `${money(p.range[0])} – ${money(p.range[1])}` : money(p.price)}{off > 0 && <span className="badge" style={{position:'static',marginLeft:12}}>Save {off}%</span>}</> : 'Price on request — message us on WhatsApp'}
        </div>
        {d.short && <div dangerouslySetInnerHTML={{ __html: d.short }} />}
        {d.attrs?.length > 0 && <ul>{d.attrs.map((a, i) => <li key={i}><strong>{a.name}:</strong> {a.terms.join(', ')}</li>)}</ul>}
        <ProductActions p={p} />
        <p><small>Delivered nationwide across the UK. Questions about sizes or colours? WhatsApp {SITE.phoneDisplay}.</small></p>
      </div>
    </div>
    {d.desc && <section className="prose" style={{paddingBottom:30}}>
      <h2>Product Description</h2>
      <div dangerouslySetInnerHTML={{ __html: d.desc }} />
    </section>}
    {related.length > 0 && <section style={{paddingBottom:56}}>
      <h2>You May Also Like</h2>
      <div className="grid">{related.map(r => <ProductCard key={r.slug} p={r} />)}</div>
    </section>}
  </div>);
}
