import { notFound } from 'next/navigation';
import categories from '@/lib/data/categories.json';
import Explorer from '@/components/Explorer';
export const revalidate = 86400;
export const dynamicParams = true;
export function generateStaticParams() { return categories.map(c => ({ slug: c.slug })); }
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = categories.find(x => x.slug === slug);
  if (!c) return {};
  return { title: c.name, description: c.desc || `Shop ${c.name} at AB Furniture. UK nationwide delivery, cash on delivery.`, alternates: { canonical: `/category/${slug}/` } };
}
export default async function Category({ params }) {
  const { slug } = await params;
  const c = categories.find(x => x.slug === slug);
  if (!c) notFound();
  const subs = categories.filter(x => x.parentSlug === slug);
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{c.name}</h1>
    {c.desc && <p>{c.desc}</p>}
    {subs.length > 0 && <p>{subs.map(s => <a key={s.slug} href={`/category/${s.slug}/`} style={{marginRight:14,fontWeight:700,color:'var(--brass)'}}>{s.name}</a>)}</p>}
    </div></section>
    <section className="block"><div className="wrap"><Explorer presetCat={slug} /></div></section>
  </>);
}
