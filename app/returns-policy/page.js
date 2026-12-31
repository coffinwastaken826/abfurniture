import pages from '@/lib/data/pages.json';
import { SITE, waLink } from '@/lib/site';
const page = pages['returns-policy'];
export const metadata = { title: page.title, description: 'AB Furniture returns policy: 48-hour cancellation, made-to-order terms, and repair, replacement or refund for damaged, faulty or not-as-described furniture.', alternates: { canonical: '/returns-policy/' }, openGraph: { title: page.title + ' | AB Furniture', description: 'AB Furniture returns policy: 48-hour cancellation, made-to-order terms, and repair, replacement or refund for damaged, faulty or not-as-described furniture.', url: 'https://abfurnitureuk.vercel.app/returns-policy/' } };
export default function Page() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{page.title}</h1></div></section>
    <section className="block"><div className="wrap prose">
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      {'returns-policy' === 'contact-us' && <p>
        <a className="btn" href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>{' '}
        <a className="btn brass" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        <br/><br/>{SITE.address}<br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
    </div></section>
  </>);
}
