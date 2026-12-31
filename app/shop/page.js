import Link from 'next/link';
import Explorer from '@/components/Explorer';
import products from '@/lib/data/products-index.json';
import categories from '@/lib/data/categories.json';
import { SITE } from '@/lib/site';
import { catName, breadcrumbLd, itemListLd } from '@/lib/seo';
const initial = products.slice(0, 24);
const hero = products.find(p => p.cats.includes('top-sales'));
export const metadata = { title: 'Shop All Furniture',
  description: `Browse ${products.length.toLocaleString()} sofas, beds, wardrobes and bedroom furniture at AB Furniture. UK nationwide delivery, cash on delivery, order on WhatsApp.`,
  alternates: { canonical: '/shop/' },
  openGraph: { title: 'Shop All Furniture | AB Furniture', url: `${SITE.url}/shop/`,
    images: [{ url: hero.img, alt: hero.alt }] },
  twitter: { card: 'summary_large_image', images: [hero.img] } };
export default function Shop() {
  const main = categories.filter(c => !c.parentSlug).sort((a, b) => b.count - a.count).slice(0, 12);
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([['Home','/'],['Shop','/shop/']])) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd(products, 'All furniture at AB Furniture')) }} />
    <section className="page-hero"><div className="wrap">
      <p className="crumbs"><Link href="/">Home</Link> / Shop</p>
      <h1>Shop All Furniture</h1>
      <p>AB Furniture stocks {products.length.toLocaleString()} sofas, sofa beds, divan and ottoman beds, mirrored wardrobes and bedroom furniture, delivered across mainland UK with cash on delivery. Search below or browse by department: {main.map((c, i) => <span key={c.slug}>{i > 0 && ', '}<Link href={`/category/${c.slug}/`} style={{fontWeight:700,color:'var(--brass)'}}>{catName(c.slug)}</Link></span>)}.</p>
    </div></section>
    <section className="block"><div className="wrap"><Explorer initial={initial} initialCount={products.length} /></div></section>
  </>);
}
