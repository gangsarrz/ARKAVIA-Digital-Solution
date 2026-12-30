import type { Metadata } from 'next';
import LegalRefundPage from '@/views/LegalRefund';

export const metadata: Metadata = {
  title: 'Kebijakan Refund | Arkavia Digital Solution',
  description: 'Ketentuan pembatalan dan pengembalian dana Arkavia Digital Solution.',
};

export default function Page() {
  return <LegalRefundPage />;
}
