import { notFound } from 'next/navigation';
import Link from 'next/link';
import products from '@/lib/data/products-index.json';
import details from '@/lib/data/product-details.json';
import { SITE, money } from '@/lib/site';
import { catName, clip, stripHtml, abs, breadcrumbLd, shippingLd, returnsLd } from '@/lib/seo';
import Gallery from '@/components/Gallery';
import ProductActions from '@/components/ProductActions';
import ProductCard from '@/components/ProductCard';
const bySlug = Object.fromEntries(products.map(p => [p.slug, p]));
// ISR: no product pages at build time; each generates on first visit and caches.
export const revalidate = 86400;
export const dynamicParams = true;
export function generateStaticParams() { return []; }
const priceText = (p) => p.range ? `${money(p.range[0])} to ${money(p.range[1])}` : p.price > 0 ? money(p.price) : 'price on request';
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) return {};
  const d = details[slug];
  const cat = p.cats[0] ? catName(p.cats[0]) : 'Furniture';
  const base = stripHtml(d?.short || '');
  const desc = clip(`${p.name} – ${priceText(p)} at AB Furniture. ${base || `${cat} with UK nationwide delivery and cash on delivery. Order on WhatsApp.`}`, 148);
  return { title: clip(p.name, 48), description: desc,
    alternates: { canonical: `/product/${slug}/` },
    openGraph: { title: `${clip(p.name, 70)} | AB Furniture`, description: desc, type: 'website',
      url: `${SITE.url}/product/${slug}/`, images: [{ url: p.img, alt: p.alt }] },
    twitter: { card: 'summary_large_image', title: clip(p.name, 70), description: desc, images: [p.img] } };
}
export default async function Product({ params }) {
  const { slug } = await params;
  const p = bySlug[slug];
  if (!p) notFound();
  const d = details[slug] || {};
  const cat = p.cats[0] ? catName(p.cats[0]) : 'Furniture';
  const off = p.regular ? Math.round((1 - p.price / p.regular) * 100) : 0;
  const related = products.filter(x => x.slug !== slug && x.cats.some(c => p.cats.includes(c))).slice(0, 4);
  const description = stripHtml(d.short || '') ||
    `${p.name} from AB Furniture. ${cat} delivered nationwide across mainland UK with cash on delivery. Message us on WhatsApp to confirm size, colour and delivery date.`;
  const offer = p.range
    ? { '@type': 'AggregateOffer', url: `${SITE.url}/product/${slug}/`, priceCurrency: 'GBP',
        lowPrice: p.range[0], highPrice: p.range[1], offerCount: 1,
        availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
        seller: { '@id': `${SITE.url}/#organization` }, shippingDetails: shippingLd(), hasMerchantReturnPolicy: returnsLd() }
    : p.price > 0
    ? { '@type': 'Offer', url: `${SITE.url}/product/${slug}/`, priceCurrency: 'GBP', price: p.price,
        availability: p.stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        itemCondition: 'https://schema.org/NewCondition',
        seller: { '@id': `${SITE.url}/#organization` }, shippingDetails: shippingLd(), hasMerchantReturnPolicy: returnsLd() }
    : null;
  const ld = { '@context': 'https://schema.org', '@type': 'Product', name: p.name,
    image: [abs(p.img), ...(d.gallery || []).map(g => g.src)],
    description, category: cat, ...(d.sku ? { sku: d.sku } : {}),
    brand: { '@type': 'Brand', name: 'AB Furniture' },
    ...(offer ? { offers: offer } : {}) };
  const crumbs = [['Home', '/'], ['Shop', '/shop/'],
    ...(p.cats[0] ? [[cat, `/category/${p.cats[0]}/`]] : []), [p.name, `/product/${slug}/`]];
  return (<div className="wrap">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(crumbs)) }} />
    <p className="crumbs" style={{paddingTop:22}}>{crumbs.map(([n, h], i) =>
      <span key={h}>{i > 0 && ' / '}{i < crumbs.length - 1 ? <Link href={h}>{n}</Link> : clip(n, 60)}</span>)}</p>
    <div className="product-grid">
      <Gallery main={p.img} alt={p.alt} name={p.name} gallery={d.gallery} />
      <div>
        <h1 style={{marginTop:0}}>{p.name}</h1>
        <div className="price" style={{fontSize:'1.7rem'}}>
          {p.price > 0 ? <>{p.regular && <del>{money(p.regular)}</del>}{p.range ? `${money(p.range[0])} – ${money(p.range[1])}` : money(p.price)}{off > 0 && <span className="badge" style={{position:'static',marginLeft:12}}>Save {off}%</span>}</> : 'Price on request — message us on WhatsApp'}
        </div>
        {d.short ? <div dangerouslySetInnerHTML={{ __html: d.short }} /> : <p>{description}</p>}
        {d.attrs?.length > 0 && <ul>{d.attrs.map((a, i) => <li key={i}><strong>{a.name}:</strong> {a.terms.join(', ')}</li>)}</ul>}
        <ProductActions p={p} />
        <p><small>Category: {p.cats.map((c, i) => <span key={c}>{i > 0 && ', '}<Link href={`/category/${c}/`} style={{fontWeight:700,color:'var(--brass)'}}>{catName(c)}</Link></span>)}. Delivered nationwide across mainland UK, cash on delivery available. Questions about sizes or colours? WhatsApp {SITE.phoneDisplay}. See the <Link href="/delivery-policy/">delivery policy</Link> and <Link href="/returns-policy/">returns policy</Link>.</small></p>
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
