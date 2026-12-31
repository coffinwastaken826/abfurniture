import Explorer from '@/components/Explorer';
export const metadata = { title: 'Shop All Furniture', description: 'Browse sofas, beds, wardrobes and bedroom furniture at AB Furniture. UK delivery, cash on delivery.', alternates: { canonical: '/shop/' } };
export default function Shop() {
  return (<>
    <section className="page-hero"><div className="wrap"><div className="kicker">AB Furniture</div><h1>Shop All Furniture</h1>
    <p>Sofas, beds, wardrobes and more, delivered UK wide.</p></div></section>
    <section className="block"><div className="wrap"><Explorer /></div></section>
  </>);
}
