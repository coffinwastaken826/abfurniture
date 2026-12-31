import { notFound } from 'next/navigation';
import Link from 'next/link';
import categories from '@/lib/data/categories.json';
import products from '@/lib/data/products-index.json';
import Explorer from '@/components/Explorer';
import { SITE } from '@/lib/site';
import { catName, categoryIntro, familySlugs, clip, breadcrumbLd, itemListLd } from '@/lib/seo';
export const revalidate = 86400;
export const dynamicParams = true;
export function generateStaticParams() { return categories.map(c => ({ slug: c.slug })); }
const inCat = (slug) => { const fam = familySlugs(slug); return products.filter(p => p.cats.some(x => fam.includes(x))); };
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = categories.find(x => x.slug === slug);
  if (!c) return {};
  const list = inCat(slug);
  const desc = clip(categoryIntro(c, list.length), 155);
  const img = list.find(p => !p.img.includes('placeholder'));
  return { title: `${catName(slug)}`, description: desc, alternates: { canonical: `/category/${slug}/` },
    openGraph: { title: `${catName(slug)} | AB Furniture`, description: desc,
      url: `${SITE.url}/category/${slug}/`, images: img ? [{ url: img.img, alt: img.alt }] : [] },
    twitter: { card: 'summary_large_image', images: img ? [img.img] : [] } };
}
export default async function Category({ params }) {
  const { slug } = await params;
  const c = categories.find(x => x.slug === slug);
  if (!c) notFound();
  const list = inCat(slug);
  const subs = categories.filter(x => x.parentSlug === slug);
  const parent = c.parentSlug ? categories.find(x => x.slug === c.parentSlug) : null;
  const crumbs = [['Home', '/'], ['Shop', '/shop/'],
    ...(parent ? [[catName(parent.slug), `/category/${parent.slug}/`]] : []),
    [catName(slug), `/category/${slug}/`]];
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(crumbs)) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd(list, `${catName(slug)} at AB Furniture`)) }} />
    <section className="page-hero"><div className="wrap">
      <p className="crumbs">{crumbs.map(([n, h], i) => <span key={h}>{i > 0 && ' / '}{i < crumbs.length - 1 ? <Link href={h}>{n}</Link> : n}</span>)}</p>
      <h1>{catName(slug)}</h1>
      <p>{categoryIntro(c, list.length)}</p>
      {subs.length > 0 && <p className="subcats">{subs.map(s =>
        <Link key={s.slug} href={`/category/${s.slug}/`}>{catName(s.slug)}</Link>)}</p>}
    </div></section>
    <section className="block"><div className="wrap">
      <Explorer presetCat={slug} presetCats={familySlugs(slug)} initial={list.slice(0, 24)} initialCount={list.length} />
      <div className="prose" style={{marginTop:40}}>
        <h2>How do I order {catName(slug).toLowerCase()} from AB Furniture?</h2>
        <p>Add a piece to your basket or message AB Furniture on WhatsApp on {SITE.phoneDisplay} with the product name. We confirm the size, colour, total price including delivery and estimated delivery date, and cash on delivery is available across mainland UK. Read the <Link href="/delivery-policy/">delivery policy</Link> and <Link href="/returns-policy/">returns policy</Link> before ordering made-to-order pieces.</p>
      </div>
    </div></section>
  </>);
}
