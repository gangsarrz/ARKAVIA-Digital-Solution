import type { Metadata } from 'next';
import LegalPrivacyPage from '@/views/LegalPrivacy';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi | Arkavia Digital Solution',
  description: 'Kebijakan privasi dan pengelolaan data pelanggan Arkavia Digital Solution.',
};

export default function Page() {
  return <LegalPrivacyPage />;
}
