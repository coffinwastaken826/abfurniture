import pages from '@/lib/data/pages.json';
import { SITE, waLink } from '@/lib/site';
const page = pages['contact-us'];
export const metadata = { title: page.title, description: 'Contact AB Furniture on +44 7777 600717 or WhatsApp. Unit 1, Westminster Industrial Estate, Cradley Road, DY2 9SW, West Midlands, United Kingdom.', alternates: { canonical: '/contact-us/' }, openGraph: { title: page.title + ' | AB Furniture', description: 'Contact AB Furniture on +44 7777 600717 or WhatsApp. Unit 1, Westminster Industrial Estate, Cradley Road, DY2 9SW, West Midlands, United Kingdom.', url: 'https://abfurnitureuk.vercel.app/contact-us/' } };
export default function Page() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{page.title}</h1></div></section>
    <section className="block"><div className="wrap prose">
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      {'contact-us' === 'contact-us' && <p>
        <a className="btn" href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>{' '}
        <a className="btn brass" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        <br/><br/>{SITE.address}<br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
    </div></section>
  </>);
}
