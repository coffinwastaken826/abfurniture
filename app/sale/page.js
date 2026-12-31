import Explorer from '@/components/Explorer';
export const metadata = { title: 'Sale Items', description: 'Furniture on sale at AB Furniture. Sofas, beds and wardrobes at reduced prices.', alternates: { canonical: '/sale/' } };
export default function Sale() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">Reduced Prices</div><h1>Sale Items</h1></div></section>
    <section className="block"><div className="wrap"><Explorer saleOnly /></div></section>
  </>);
}
