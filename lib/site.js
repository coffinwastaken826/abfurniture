export const SITE = {
  name: 'AB Furniture',
  url: 'https://abfurnitureuk.vercel.app',
  phoneDisplay: '+44 7777 600717',
  phoneHref: 'tel:+447777600717',
  whatsapp: '447777600717',
  email: 'hello@abfurniture.co.uk',
  address: 'Unit 1, Westminster Industrial Estate, Cradley Road, DY2 9SW, West Midlands, United Kingdom',
};
export const waLink = (msg) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
export const money = (n) => '£' + Number(n).toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
