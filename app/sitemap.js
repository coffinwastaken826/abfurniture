import products from '@/lib/data/products-index.json';
import categories from '@/lib/data/categories.json';
import { SITE } from '@/lib/site';
export const dynamic = 'force-static';
export default function sitemap() {
  const today = new Date().toISOString().slice(0, 10);
  const pages = [['', 1], ['shop/', 0.9], ['sale/', 0.9], ['about-us/', 0.5], ['contact-us/', 0.5],
    ['delivery-policy/', 0.4], ['returns-policy/', 0.4], ['shipping-returns/', 0.4],
    ['terms-and-conditions/', 0.3], ['privacy-policy/', 0.3]];
  return [
    ...pages.map(([p, priority]) => ({ url: `${SITE.url}/${p}`, lastModified: today, changeFrequency: 'weekly', priority })),
    ...categories.map(c => ({ url: `${SITE.url}/category/${c.slug}/`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 })),
    ...products.map(p => ({ url: `${SITE.url}/product/${p.slug}/`, lastModified: today, changeFrequency: 'weekly', priority: 0.6 })),
  ];
}
