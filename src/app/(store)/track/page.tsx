import type { Metadata } from 'next';
import TrackPage from '@/views/Track';

export const metadata: Metadata = {
  title: 'Lacak Pesanan | Arkavia Digital Solution',
  description: 'Cek progres pengerjaan website dan social media management Anda di Arkavia.',
};

export default function Page() {
  return <TrackPage />;
}
