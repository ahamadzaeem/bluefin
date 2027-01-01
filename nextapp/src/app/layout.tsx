import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'BlueFin — Omega-3 Fish Oil Capsules 1000 mg & 500 mg | Pure Family Wellness',
  description:
    'Responsibly sourced from Indian coastal waters. Pure, mercury-free, heavy-metal tested BlueFin Omega 3 fish oil capsules (1000 mg & 500 mg) for heart health, brain, joints, skin, and everyday family wellness with zero fishy aftertaste.',
  keywords: [
    'BlueFin',
    'Omega 3 fish oil capsules',
    'Best fish oil capsules in India',
    'Omega 3 capsules for men and women',
    'Pure fish oil softgels',
    'High strength omega 3 capsules',
    'Top selling omega 3 fish oil capsule',
    'Safest fish oil capsule',
    'Omega 3 for heart health',
    'Fish oil for high cholesterol / triglycerides',
    'Best supplement for healthy heart',
    'Fish oil for joint pain and stiffness',
    'Omega 3 for knee pain / arthritis',
    'Natural anti-inflammatory supplement',
    'Omega 3 for brain health and memory',
    'Fish oil for dry eyes',
    'Supplements for mental focus and energy',
    'Fish oil capsules for glowing skin',
    'Omega 3 for hair fall / hair growth',
    'Daily immunity booster capsules',
    'Which omega 3 fish oil capsule is best for daily use?',
    'Is fish oil good for heart and joints?',
    'How much EPA and DHA do I need daily?',
    'Fish oil capsules without fishy aftertaste / burps',
    'Can I take omega 3 capsules every day?',
    'Best time to take fish oil capsules morning or night',
    'Cod liver oil vs fish oil capsules which is better',
    'Mercury-free fish oil capsules',
    'FSSAI approved omega 3 supplement',
    'Double strength / Triple strength omega 3',
    'EPA 180mg DHA 120mg fish oil',
    'EPA 180 mg DHA 120 mg fish oil',
    'Deep sea fish oil capsules',
    'Burpless / No Fishy Aftertaste',
    'Heavy-Metal Tested',
    'Best omega 3 supplement in Kerala',
    'Fish oil capsules online delivery India',
    'Online available fish oil capsules',
    'Fish oil',
    'Fish oil capsules',
    'Fish oil capsules 500 mg',
    'Fish oil capsules 1000 mg',
    'Family Fish oil',
    'Best sardine oil',
    'Oil suitable for veg',
    'Full tested fish oil',
    'Kerala',
    'Best fish oil for women',
    'Black bottle',
    'Child lock capped fish oil',
    'Fish sourced from Indian waters',
    'Most selling capsule in Kerala',
    'Capsule vs Oil',
    'Why capsule is better than normal oil',
    'Antioxidant added fish oil',
    'High shelf life',
    'Highly effective fish oil',
    'Importance of omega 3',
    'Best source of omega 3',
  ],
  openGraph: {
    title: 'BlueFin — Pure Omega-3 Fish Oil Capsules (1000 mg & 500 mg)',
    description:
      'Mercury-free, heavy-metal tested Omega 3 fish oil softgels sourced from Indian coastal waters for heart, brain, joints, and daily family wellness.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'BlueFin Wellness',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BlueFin — Pure Omega-3 Fish Oil Capsules',
    description:
      'Mercury-free, heavy-metal tested Omega 3 fish oil capsules (1000 mg & 500 mg) for everyday family wellness.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { CartProvider } from '@/context/CartContext';
import CartDrawer from '@/components/CartDrawer';
import PostPurchaseReviewPrompt from '@/components/PostPurchaseReviewPrompt';
import BluefinChatbot from '@/components/BluefinChatbot';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
          <CartDrawer />
          <PostPurchaseReviewPrompt />
          <BluefinChatbot />
        </CartProvider>
      </body>
    </html>
  );
}
