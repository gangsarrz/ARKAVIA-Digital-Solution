import type { Metadata } from 'next';
import CheckoutPage from '@/views/Checkout';

export const metadata: Metadata = {
  title: 'Checkout | Arkavia Digital Solution',
  description: 'Selesaikan pemesanan layanan website dan social media management Arkavia.',
};

export default function Page() {
  return <CheckoutPage />;
}
