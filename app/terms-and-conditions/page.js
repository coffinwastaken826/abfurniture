import pages from '@/lib/data/pages.json';
import { pageMeta } from '@/lib/seo';
import { SITE, waLink } from '@/lib/site';
const page = pages['terms-and-conditions'];
export const metadata = pageMeta({ title: 'Terms & Conditions of Sale', description: 'Terms and conditions for ordering furniture from AB Furniture, including made-to-order production, delivery, payment and cash on delivery.', path: '/terms-and-conditions/' });
export default function Page() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>{page.title}</h1></div></section>
    <section className="block"><div className="wrap prose">
      <div dangerouslySetInnerHTML={{ __html: page.html }} />
      {'terms-and-conditions' === 'contact-us' && <p>
        <a className="btn" href={SITE.phoneHref}>Call {SITE.phoneDisplay}</a>{' '}
        <a className="btn brass" href={waLink('Hello AB Furniture, I have a question.')} target="_blank" rel="noreferrer">WhatsApp Us</a>
        <br/><br/>{SITE.address}<br/><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
    </div></section>
  </>);
}
