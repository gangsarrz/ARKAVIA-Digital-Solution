import type { Metadata } from 'next';
import PaymentStatusPage from '@/views/PaymentStatus';

export const metadata: Metadata = {
  title: 'Status Pembayaran | Arkavia Digital Solution',
  description: 'Pantau status pembayaran pesanan Arkavia Digital Solution.',
};

export default function Page() {
  return <PaymentStatusPage />;
}
