import categories from '@/lib/data/categories.json';
import { SITE } from '@/lib/site';

export const catBySlug = Object.fromEntries(categories.map(c => [c.slug, c]));
const NICE = { 'turkish-furniture': 'Turkish Furniture', 'chest-of-drawers': 'Chest of Drawers',
  'bedroom-furniture-set': 'Bedroom Furniture Sets', 'new-product': 'New Products' };
export const catName = (slug) => NICE[slug] || catBySlug[slug]?.name || slug.replace(/-/g, ' ');
export const childSlugs = (slug) => categories.filter(c => c.parentSlug === slug).map(c => c.slug);
export const familySlugs = (slug) => [slug, ...childSlugs(slug),
  ...childSlugs(slug).flatMap(childSlugs)];
export const stripHtml = (s = '') => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
export const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
export const abs = (path) => path.startsWith('http') ? path : SITE.url + path;

const INTROS = {
  sofas: 'AB Furniture sells velvet, fabric, Chesterfield, corner and U-shape sofas for UK living rooms, including Turkish designs with storage. Compare sizes, colours and sale prices below, then order on WhatsApp with cash on delivery and nationwide UK delivery.',
  beds: 'Shop divan, ottoman storage, panel, sleigh and upholstered beds at AB Furniture, in single, double, king and super king sizes, many with mattresses included. Every bed is delivered across mainland UK and cash on delivery is available.',
  wardrobes: 'Mirrored and sliding-door wardrobes from 1 to 10 doors, with hanging rails, shelves and drawers for bedrooms of every size. AB Furniture delivers wardrobes nationwide across the UK, with cash on delivery on every order.',
  'sofa-beds': 'Turkish sofa beds that fold flat for guests and hide storage underneath, in velvet and woven fabrics. A practical spare bed for living rooms and studio flats, delivered UK wide with cash on delivery.',
  'bedroom-furniture-set': 'Complete bedroom furniture sets pairing beds with wardrobes, chests of drawers and bedside tables in matching finishes. Buying a set keeps the room coordinated and is delivered together across mainland UK.',
  'ottoman-storage-beds': 'Ottoman storage beds lift on gas struts to reveal full under-bed storage for bedding, clothes and shoes. Choose velvet or fabric upholstery in double, king and super king sizes, delivered UK wide.',
  'divan-beds': 'Divan beds with built-in drawers and mattress options, in single to super king sizes. A firm, space-saving base for UK bedrooms, with cash on delivery and nationwide delivery from AB Furniture.',
  'turkish-furniture': 'Turkish furniture made to order, including ornate velvet sofa suites, sofa beds and bedroom pieces with carved and gilded detailing. AB Furniture imports these ranges for UK homes and delivers nationwide.',
  'chest-of-drawers': 'Chests of drawers for bedroom and hallway storage, in mirrored, upholstered and wood-effect finishes. Pair one with a matching wardrobe or bed from AB Furniture, delivered across the UK.',
  'dining-tables': 'Dining tables for family meals and entertaining, in modern and classic styles. AB Furniture delivers dining furniture nationwide across mainland UK, with cash on delivery available.',
  'coffee-tables': 'Coffee tables to finish a living room, from mirrored and glass designs to solid statement pieces. Delivered UK wide by AB Furniture with cash on delivery.',
  'tv-stands': 'TV stands and media units with storage for consoles, boxes and cables, in mirrored and contemporary finishes. Nationwide UK delivery and cash on delivery from AB Furniture.',
  mattress: 'Memory foam and pocket-sprung mattresses in UK single, double, king and super king sizes, made to pair with AB Furniture divan, ottoman and panel beds. Delivered across mainland UK.',
  'bedside-table': 'Bedside tables and cabinets for lamps, books and chargers, in finishes that match AB Furniture beds and wardrobes. Nationwide UK delivery, cash on delivery available.',
  'top-sales': 'The best-selling sofas, beds and wardrobes at AB Furniture right now, chosen by customers across the UK. Order on WhatsApp with cash on delivery and nationwide delivery.',
  'new-product': 'The newest sofas, beds, wardrobes and bedroom furniture added to AB Furniture. Fresh Turkish and velvet designs, delivered nationwide across the UK with cash on delivery.',
  'panel-beds': 'Upholstered panel beds with tall, padded headboards in velvet and fabric, in double to super king sizes. A hotel-style centrepiece for UK bedrooms, delivered nationwide.',
  'sleigh-beds': 'Sleigh beds with curved headboards and footboards in plush velvet and fabric upholstery. Classic styling for UK bedrooms, with mattress options and cash on delivery.',
  'sliding-door-wardrobes': 'Sliding-door wardrobes save floor space in smaller bedrooms, with mirrored panels and organised hanging and shelf storage inside. Delivered across mainland UK by AB Furniture.',
};
export function categoryIntro(c, count) {
  if (INTROS[c.slug]) return INTROS[c.slug];
  const name = catName(c.slug);
  const parent = c.parentSlug ? catName(c.parentSlug) : null;
  const variants = [
    `Shop ${count.toLocaleString()} ${name} designs at AB Furniture${parent ? `, part of our ${parent} range` : ''}. Compare styles, sizes and sale prices, then order on WhatsApp with cash on delivery and nationwide UK delivery.`,
    `AB Furniture stocks ${count.toLocaleString()} ${name} options for UK homes${parent ? ` within ${parent}` : ''}, in a choice of fabrics, finishes and sizes. Every order can be paid for on delivery, anywhere in mainland UK.`,
    `Browse the ${name} collection at AB Furniture: ${count.toLocaleString()} pieces with clear prices and product photos. Message us on WhatsApp for sizes and colours, and pay cash on delivery when your furniture arrives.`,
  ];
  const h = [...c.slug].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return variants[h % variants.length];
}

export const FAQS = [
  ['What does AB Furniture sell?',
   'AB Furniture sells sofas, Turkish sofa beds, divan and ottoman storage beds, mattresses, mirrored wardrobes from 1 to 10 doors, bedroom furniture sets, dining tables, coffee tables and TV stands, with over 2,900 products in the online store.'],
  ['Do you offer cash on delivery?',
   'Yes. Cash on delivery is available on AB Furniture orders, so you can inspect your furniture at your door before paying. Orders are confirmed on WhatsApp on +44 7777 600717.'],
  ['Where does AB Furniture deliver?',
   'AB Furniture delivers to mainland UK addresses from Unit 1, Westminster Industrial Estate, Cradley Road, DY2 9SW, West Midlands. For the Scottish Highlands, islands, Northern Ireland, the Isle of Man and the Channel Islands, contact us for a delivery quote before ordering.'],
  ['How much is delivery?',
   'Under the AB Furniture delivery policy, delivery is free on orders over £1,000 and £49 on orders under £1,000. The delivery charge is confirmed before you pay.'],
  ['How long does delivery take?',
   'Most AB Furniture pieces are made to order. The delivery policy states production takes 6 to 8 weeks, then freight to the UK takes a further 7 to 10 days, and an estimated delivery date is sent when your order is confirmed. Message us on WhatsApp for the current timescale on a specific product.'],
  ['Can I cancel or return my order?',
   'You can cancel within 48 hours of ordering for a full refund. Because pieces are made to your chosen fabric, finish and size, change-of-mind returns cannot be accepted once production begins. If your furniture arrives damaged, faulty or not as described, contact AB Furniture within 14 days of delivery with photos and we will repair, replace or refund it.'],
  ['How do I check sizes, colours or stock before ordering?',
   'Message AB Furniture on WhatsApp on +44 7777 600717 with the product name. We can confirm dimensions, fabric and colour options, the total price including delivery, and the estimated delivery date before you commit.'],
];
export const faqLd = () => ({ '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: FAQS.map(([q, a]) => ({ '@type': 'Question', name: q,
    acceptedAnswer: { '@type': 'Answer', text: a } })) });

export const breadcrumbLd = (items) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1,
    name, item: SITE.url + path })) });

export const itemListLd = (products, name) => ({ '@context': 'https://schema.org', '@type': 'ItemList',
  name, numberOfItems: products.length,
  itemListElement: products.slice(0, 24).map((p, i) => ({ '@type': 'ListItem', position: i + 1,
    url: `${SITE.url}/product/${p.slug}/`, name: p.name })) });

// Per the detailed delivery policy page (free over £1,000, otherwise £49;
// made to order 6-8 weeks + 7-10 days freight). NOTE: the older
// shipping-returns page conflicts (£100, 3-7 days) - flagged to Aqib.
export const shippingLd = () => ({ '@type': 'OfferShippingDetails',
  shippingRate: { '@type': 'MonetaryAmount', value: 49, currency: 'GBP' },
  shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'GB' },
  deliveryTime: { '@type': 'ShippingDeliveryTime',
    handlingTime: { '@type': 'QuantitativeValue', minValue: 42, maxValue: 56, unitCode: 'DAY' },
    transitTime: { '@type': 'QuantitativeValue', minValue: 7, maxValue: 10, unitCode: 'DAY' } } });

// Per returns policy: cancel within 48h; made-to-order, so no change-of-mind
// returns after production; damaged/faulty reported within 14 days.
export const returnsLd = () => ({ '@type': 'MerchantReturnPolicy',
  applicableCountry: 'GB',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 14,
  merchantReturnLink: `${SITE.url}/returns-policy/` });
