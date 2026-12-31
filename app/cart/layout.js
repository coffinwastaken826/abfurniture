import { pageMeta } from '@/lib/seo';
export const metadata = pageMeta({ title: 'Your Basket',
  description: 'Your AB Furniture basket. Review your sofas, beds and wardrobes, then order on WhatsApp with cash on delivery across mainland UK.',
  path: '/cart/', noindex: true });
export default function Layout({ children }) { return children; }
