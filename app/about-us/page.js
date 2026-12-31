import pages from '@/lib/data/pages.json';
import { SITE, waLink } from '@/lib/site';
const page = pages['about-us'];
export const metadata = { title: page.title, description: 'About AB Furniture, a West Midlands furniture store selling sofas, beds, wardrobes and bedroom furniture with UK nationwide delivery and cash on delivery.', alternates: { canonical: '/about-us/' }, openGraph: { title: page.title + ' | AB Furniture', description: 'About AB Furniture, a West Midlands furniture store selling sofas, beds, wardrobes and bedroom furniture with UK nationwide delivery and cash on delivery.', url: 'https://abfurnitureuk.vercel.app/about-us/' } };
export default function Page() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{page.title}</h1></div></section>
    <section className="block"><div className="wrap prose">
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      {'about-us' === 'contact-us' && <p>
        <a className="btn" href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>{' '}
        <a className="btn brass" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        <br/><br/>{SITE.address}<br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
    </div></section>
  </>);
}
