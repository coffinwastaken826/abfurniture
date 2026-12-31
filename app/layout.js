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
  description: 'Velvet and fabric sofas, Chesterfield and corner sofas, Turkish sofa beds, divan and ottoman beds, and mirrored wardrobes from 1 to 10 doors. UK nationwide delivery, cash on delivery.',
  openGraph: { siteName: 'AB Furniture', type: 'website', locale: 'en_GB' },
};
export default function RootLayout({ children }) {
  const ld = { '@context': 'https://schema.org', '@type': 'FurnitureStore', name: 'AB Furniture',
    url: SITE.url, telephone: SITE.phoneDisplay, email: SITE.email,
    address: { '@type': 'PostalAddress', streetAddress: 'Unit 1, Westminster Industrial Estate, Cradley Road', addressLocality: 'West Midlands', postalCode: 'DY2 9SW', addressCountry: 'GB' },
    priceRange: '£40 - £1120' };
  return (
    <html lang="en-GB" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <CartProvider><Header /><main>{children}</main><Footer /></CartProvider>
      </body>
    </html>
  );
}
