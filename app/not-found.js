import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({ title: 'Page Not Found',
  description: 'This page could not be found at AB Furniture. Browse sofas, beds, wardrobes and bedroom furniture with UK delivery and cash on delivery.',
  path: '/404/', noindex: true });
export default function NotFound() {
  return (<section className="page-hero"><div className="wrap">
    <div className="kicker">AB Furniture</div><h1>Page Not Found</h1>
    <p>That page has moved or no longer exists. Browse the full range instead.</p>
    <p><Link className="btn" href="/shop/">Shop All Furniture</Link>{' '}
    <Link className="btn ghost" href="/sale/">View Sale</Link></p>
  </div></section>);
}
