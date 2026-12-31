import pages from '@/lib/data/pages.json';
import { pageMeta } from '@/lib/seo';
import { SITE, waLink } from '@/lib/site';
const page = pages['delivery-policy'];
export const metadata = pageMeta({ title: 'Delivery Policy – UK Furniture Delivery', description: 'AB Furniture delivery policy: mainland UK delivery charges, made-to-order production and freight timescales, and what happens on delivery day.', path: '/delivery-policy/' });
export default function Page() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{page.title}</h1></div></section>
    <section className="block"><div className="wrap prose">
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      {'delivery-policy' === 'contact-us' && <p>
        <a className="btn" href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>{' '}
        <a className="btn brass" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        <br/><br/>{SITE.address}<br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
    </div></section>
  </>);
}
