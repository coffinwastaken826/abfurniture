import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartProvider from '@/components/CartProvider';
import { SITE } from '@/lib/site';
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'AB Furniture | Sofas, Beds & Wardrobes Delivered UK Wide', template: '%s | AB Furniture' },
  description: 'Velvet sofas, Turkish sofa beds, divan and ottoman beds and mirrored wardrobes 1 to 10 doors. UK delivery, cash on delivery.',
  openGraph: { siteName: 'AB Furniture', type: 'website', locale: 'en_GB', url: SITE.url,
    title: 'AB Furniture | Sofas, Beds & Wardrobes Delivered UK Wide',
    description: 'Velvet sofas, Turkish sofa beds, divan and ottoman beds and mirrored wardrobes 1 to 10 doors. UK delivery, cash on delivery.' },
  twitter: { card: 'summary_large_image',
    title: 'AB Furniture | Sofas, Beds & Wardrobes Delivered UK Wide',
    description: 'Velvet sofas, Turkish sofa beds, divan and ottoman beds and mirrored wardrobes 1 to 10 doors. UK delivery, cash on delivery.' },
  robots: { index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  authors: [{ name: 'AB Furniture', url: SITE.url }], creator: 'AB Furniture',
  publisher: 'AB Furniture', category: 'Furniture', formatDetection: { telephone: false },
};
export default function RootLayout({ children }) {
  const address = { '@type': 'PostalAddress', streetAddress: 'Unit 1, Westminster Industrial Estate, Cradley Road',
    addressLocality: 'West Midlands', postalCode: 'DY2 9SW', addressCountry: 'GB' };
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'FurnitureStore', '@id': `${SITE.url}/#store`, name: 'AB Furniture',
      url: SITE.url, telephone: SITE.phoneDisplay, email: SITE.email, address,
      areaServed: { '@type': 'Country', name: 'United Kingdom' },
      priceRange: '£40 - £1120',
      description: 'UK furniture store selling velvet and fabric sofas, Turkish sofa beds, divan and ottoman beds, mirrored wardrobes and bedroom furniture, with nationwide delivery and cash on delivery.' },
    { '@type': 'Organization', '@id': `${SITE.url}/#organization`, name: 'AB Furniture',
      url: SITE.url, telephone: SITE.phoneDisplay, email: SITE.email, address,
      contactPoint: { '@type': 'ContactPoint', telephone: SITE.phoneDisplay,
        contactType: 'sales', areaServed: 'GB', availableLanguage: 'en' } },
    { '@type': 'WebSite', '@id': `${SITE.url}/#website`, name: 'AB Furniture', url: SITE.url,
      publisher: { '@id': `${SITE.url}/#organization` },
      potentialAction: { '@type': 'SearchAction',
        target: { '@type': 'EntryPoint', urlTemplate: `${SITE.url}/shop/?q={search_term_string}` },
        'query-input': 'required name=search_term_string' } },
  ] };
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <CartProvider><Header /><main>{children}</main><Footer /></CartProvider>
      </body>
    </html>
  );
}
