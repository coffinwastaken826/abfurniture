import Link from 'next/link';
import Explorer from '@/components/Explorer';
import products from '@/lib/data/products-index.json';
import { SITE } from '@/lib/site';
import { breadcrumbLd, itemListLd, pageMeta } from '@/lib/seo';
const sale = products.filter(p => p.onSale);
const hero = sale[0];
export const metadata = pageMeta({ title: 'Furniture Sale UK',
  description: `${sale.length.toLocaleString()} sofas, beds and wardrobes on sale at AB Furniture, reduced prices on every product. UK delivery, cash on delivery.`,
  path: '/sale/', image: hero.img, imageAlt: hero.alt });
export default function Sale() {
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd([['Home','/'],['Sale','/sale/']])) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd(sale, 'Furniture on sale at AB Furniture')) }} />
    <section className="page-hero"><div className="wrap">
      <p className="crumbs"><Link href="/">Home</Link> / Sale</p>
      <h1>Furniture Sale</h1>
      <p>{sale.length.toLocaleString()} reduced sofas, beds, wardrobes and bedroom pieces at AB Furniture, with the saving shown on every product card. Sale prices include cash on delivery across mainland UK; message us on WhatsApp on {SITE.phoneDisplay} to confirm sizes, colours and delivery dates before ordering.</p>
    </div></section>
    <section className="block"><div className="wrap"><Explorer saleOnly initial={sale.slice(0, 24)} initialCount={sale.length} /></div></section>
  </>);
}
