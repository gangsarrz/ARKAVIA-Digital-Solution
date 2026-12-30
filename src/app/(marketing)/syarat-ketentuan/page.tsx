import type { Metadata } from 'next';
import LegalTermsPage from '@/views/LegalTerms';

export const metadata: Metadata = {
  title: 'Syarat & Ketentuan | Arkavia Digital Solution',
  description: 'Syarat dan ketentuan layanan website development dan social media management Arkavia Digital Solution.',
};

export default function Page() {
  return <LegalTermsPage />;
}
