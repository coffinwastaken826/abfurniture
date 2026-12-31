import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({ title: 'Checkout',
  description: 'Checkout at AB Furniture. Confirm your furniture order on WhatsApp and pay cash on delivery when it arrives at your UK address.',
  path: '/checkout/', noindex: true });
export default function Layout({ children }) { return children; }
