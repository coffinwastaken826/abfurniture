import pages from '@/lib/data/pages.json';
import { SITE, waLink } from '@/lib/site';
const page = pages['privacy-policy'];
export const metadata = { title: page.title, description: 'How AB Furniture collects, uses and protects your personal information when you browse the store or place an order.', alternates: { canonical: '/privacy-policy/' }, openGraph: { title: page.title + ' | AB Furniture', description: 'How AB Furniture collects, uses and protects your personal information when you browse the store or place an order.', url: 'https://abfurnitureuk.vercel.app/privacy-policy/' } };
export default function Page() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{page.title}</h1></div></section>
    <section className="block"><div className="wrap prose">
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      {'privacy-policy' === 'contact-us' && <p>
        <a className="btn" href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>{' '}
        <a className="btn brass" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        <br/><br/>{SITE.address}<br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
    </div></section>
  </>);
}
