import Link from 'next/link';
import products from '@/lib/data/products-index.json';
import categories from '@/lib/data/categories.json';
import ProductCard from '@/components/ProductCard';
import Hero3D from '@/components/Hero3DLazy';
export const metadata = { alternates: { canonical: '/' } };
const topCats = ['sofas','beds','wardrobes','sofa-beds','bedroom-furniture-set','ottoman-storage-beds','divan-beds','dining-tables','chest-of-drawers','turkish-furniture'];
export default function Home() {
  const cats = topCats.map(s => categories.find(c => c.slug === s)).filter(Boolean);
  const featured = products.filter(p => p.cats.includes('top-sales')).slice(0, 8);
  const sale = products.filter(p => p.onSale).slice(0, 8);
  return (<>
    <section className="hero"><div className="hero-grid">
      <div>
        <div className="kicker">New Living Room Collection</div>
        <h1>Velvet &amp; Turkish Sofas Built for Comfort</h1>
        <p>Shop corner, Chesterfield and storage sofa beds in plush velvet and woven fabric, plus ottoman and divan beds and mirrored wardrobes from 1 to 10 doors. Delivered nationwide across the UK.</p>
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
      <Hero3D />
    </div></section>

    <section className="block"><div className="wrap">
      <div className="sec-head"><div><div className="kicker">Browse Departments</div><h2>Furniture For Every Corner</h2></div>
      <Link className="btn ghost" href="/shop/">All categories</Link></div>
      <div className="cat-grid">
        {cats.map(c => <Link key={c.slug} className="cat-card" href={`/category/${c.slug}/`}>
          <h3>{c.name}</h3><p>{c.count.toLocaleString()} products</p></Link>)}
      </div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap">
      <div className="sec-head"><div><div className="kicker">Top Sales</div><h2>Customer Favourites</h2></div>
      <Link className="btn ghost" href="/category/top-sales/">View all</Link></div>
      <div className="grid">{featured.map(p => <ProductCard key={p.slug} p={p} />)}</div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap">
      <div className="trust">
        <div><h3>UK Nationwide Delivery</h3><p>Fast, careful delivery across mainland UK from our West Midlands warehouse.</p></div>
        <div><h3>Cash on Delivery</h3><p>Inspect your furniture at your door before paying by cash or card.</p></div>
        <div><h3>WhatsApp Support</h3><p>Direct help with room sizes, fabric swatches and delivery slots.</p></div>
        <div><h3>Quality Checked</h3><p>Solid frames, plush fabrics and smooth storage mechanisms built to last.</p></div>
      </div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap">
      <div className="sec-head"><div><div className="kicker">Sale</div><h2>On Sale Now</h2></div>
      <Link className="btn ghost" href="/sale/">All sale items</Link></div>
      <div className="grid">{sale.map(p => <ProductCard key={p.slug} p={p} />)}</div>
    </div></section>

    <section className="block" style={{paddingTop:0}}><div className="wrap prose">
      <h2>Furniture for UK living rooms and bedrooms</h2>
      <p>AB Furniture is a West Midlands furniture shop for velvet and fabric sofas, Chesterfield and corner sofas, and Turkish sofa beds with storage.</p>
      <p>For the bedroom, choose divan, ottoman storage or panel beds, memory foam mattresses, and mirrored wardrobes from 1 to 10 doors.</p>
      <h2>Common questions</h2>
      <div className="faq">
        <details><summary>Do you offer Cash on Delivery?</summary><p>Yes. You can inspect your order and pay when it is delivered.</p></details>
        <details><summary>Where do you deliver?</summary><p>We deliver across mainland UK from the West Midlands.</p></details>
        <details><summary>How do I check sizes, colours or delivery dates?</summary><p>Message us on WhatsApp on +44 7777 600717 before you order.</p></details>
      </div>
    </div></section>
  </>);
}
