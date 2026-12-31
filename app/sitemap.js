import products from '@/lib/data/products-index.json';
import categories from '@/lib/data/categories.json';
import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const pages = ['', 'shop/', 'sale/', 'about-us/', 'contact-us/', 'delivery-policy/', 'returns-policy/', 'shipping-returns/', 'terms-and-conditions/', 'privacy-policy/'];
  return [
    ...pages.map(p => ({ url: `${SITE.url}/${p}`, lastModified: today })),
    ...categories.map(c => ({ url: `${SITE.url}/category/${c.slug}/`, lastModified: today })),
    ...products.map(p => ({ url: `${SITE.url}/product/${p.slug}/`, lastModified: today })),
  ];
}
