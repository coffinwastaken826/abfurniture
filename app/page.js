import Link from 'next/link';
import products from '@/lib/data/products-index.json';
import categories from '@/lib/data/categories.json';
import ProductCard from '@/components/ProductCard';
import { SITE, money } from '@/lib/site';
import { FAQS, faqLd, familySlugs, catName } from '@/lib/seo';
const topCats = ['sofas','beds','wardrobes','sofa-beds','bedroom-furniture-set','ottoman-storage-beds','divan-beds','dining-tables','chest-of-drawers','turkish-furniture'];
const featured = products.filter(p => p.cats.includes('top-sales'));
const hero = featured[0] || products[0];
const heroSide = featured.slice(1, 3);
export const metadata = {
  title: { absolute: 'AB Furniture | Sofas, Beds & Wardrobes Delivered UK Wide' },
  description: 'AB Furniture: velvet sofas, Turkish sofa beds, divan and ottoman beds, mirrored wardrobes 1 to 10 doors. 2,900+ products, UK delivery, cash on delivery.',
  alternates: { canonical: '/' },
  openGraph: { title: 'AB Furniture | Sofas, Beds & Wardrobes Delivered UK Wide',
    description: 'Over 2,900 sofas, beds and wardrobes. UK nationwide delivery, cash on delivery.',
    url: SITE.url, images: [{ url: hero.img, alt: hero.alt }] },
  twitter: { card: 'summary_large_image', images: [hero.img] },
};
export default function Home() {
  const cats = topCats.map(s => categories.find(c => c.slug === s)).filter(Boolean)
    .map(c => ({ ...c, img: products.find(p => p.cats.some(x => familySlugs(c.slug).includes(x)) && !p.img.includes('placeholder')) }));
  const sale = products.filter(p => p.onSale).slice(0, 8);
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd()) }} />
    <section className="hero"><div className="hero-grid">
      <div>
        <div className="kicker">Sofas · Beds · Wardrobes</div>
        <h1>Velvet &amp; Turkish Sofas Built for Comfort</h1>
        <p>AB Furniture is a West Midlands furniture store selling corner, Chesterfield and storage sofa beds in plush velvet and woven fabric, plus ottoman and divan beds and mirrored wardrobes from 1 to 10 doors. Over {products.length.toLocaleString()} products, delivered nationwide across the UK with cash on delivery.</p>
        <div className="hero-cta">
          <Link className="btn" href="/shop/">Shop All Furniture</Link>
          <Link className="btn ghost" href="/sale/">View Sale</Link>
        </div>
        <div className="hero-stats">
          <div><b>{products.length.toLocaleString()}</b><span>products in store</span></div>
          <div><b>UK Wide</b><span>nationwide delivery</span></div>
          <div><b>Cash</b><span>on delivery</span></div>
        </div>
      </div>
      <div className="hero-media">
        <Link className="hero-main" href={`/product/${hero.slug}/`}>
          <img src={hero.img} alt={hero.alt} width="720" height="540" fetchPriority="high" />
          <span className="hero-cap"><strong>{hero.name}</strong><span>{money(hero.price)}</span></span>
        </Link>
        <div className="hero-side">
          {heroSide.map(p => <Link key={p.slug} href={`/product/${p.slug}/`}>
            <img src={p.img} alt={p.alt} width="360" height="270" loading="eager" />
            <span className="hero-cap small"><strong>{p.name}</strong><span>{money(p.price)}</span></span>
          </Link>)}
        </div>
      </div>
    </div></section>

    <section className="block"><div className="wrap">
      <div className="sec-head"><div><div className="kicker">Browse Departments</div><h2>What furniture does AB Furniture sell?</h2></div>
      <Link className="btn ghost" href="/shop/">All categories</Link></div>
      <div className="cat-grid">
        {cats.map(c => <Link key={c.slug} className="cat-card" href={`/category/${c.slug}/`}>
          {c.img && <img src={c.img.img} alt={`${catName(c.slug)} at AB Furniture – ${c.img.name}`} width="480" height="300" loading="lazy" />}
          <h3>{catName(c.slug)}</h3><p>{c.count.toLocaleString()} products</p></Link>)}
      </div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap">
      <div className="sec-head"><div><div className="kicker">Top Sales</div><h2>Customer Favourites</h2></div>
      <Link className="btn ghost" href="/category/top-sales/">View all</Link></div>
      <div className="grid">{featured.slice(0, 8).map(p => <ProductCard key={p.slug} p={p} />)}</div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap">
      <div className="trust">
        <div><h3>UK Nationwide Delivery</h3><p>Delivery across mainland UK from our West Midlands warehouse. Free on orders over £1,000 under our delivery policy.</p></div>
        <div><h3>Cash on Delivery</h3><p>Inspect your furniture at your door before paying. Orders are confirmed on WhatsApp.</p></div>
        <div><h3>WhatsApp Support</h3><p>Direct help with room sizes, colours and delivery dates on {SITE.phoneDisplay}.</p></div>
        <div><h3>Made to Order</h3><p>Turkish pieces built in your chosen fabric, finish and size, checked before dispatch.</p></div>
      </div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap">
      <div className="sec-head"><div><div className="kicker">Sale</div><h2>On Sale Now</h2></div>
      <Link className="btn ghost" href="/sale/">All sale items</Link></div>
      <div className="grid">{sale.map(p => <ProductCard key={p.slug} p={p} />)}</div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap prose">
      <h2>Furniture for UK living rooms and bedrooms</h2>
      <p>AB Furniture, based at {SITE.address}, sells <Link href="/category/sofas/">velvet and fabric sofas</Link>, <Link href="/category/chesterfield-sofa/">Chesterfield sofas</Link>, <Link href="/category/u-shape-sofa/">U-shape sofas</Link> and <Link href="/category/sofa-beds/">Turkish sofa beds with storage</Link> for living rooms across the UK.</p>
      <p>For the bedroom, choose <Link href="/category/divan-beds/">divan beds</Link>, <Link href="/category/ottoman-storage-beds/">ottoman storage beds</Link> or <Link href="/category/panel-beds/">panel beds</Link>, <Link href="/category/mattress/">mattresses</Link>, <Link href="/category/wardrobes/">mirrored wardrobes from 1 to 10 doors</Link> and complete <Link href="/category/bedroom-furniture-set/">bedroom furniture sets</Link>. Every order can be paid for with cash on delivery, and sizes or colours can be confirmed on WhatsApp on {SITE.phoneDisplay} before you order.</p>
      <h2>Common questions about AB Furniture</h2>
      <div className="faq">
        {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </div></section>
  </>);
}
