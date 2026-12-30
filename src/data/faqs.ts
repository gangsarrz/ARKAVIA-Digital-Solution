import type { FaqItem } from '../types';

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: {
      id: 'Harus paham teknis dulu sebelum memesan?',
      en: 'Do I need technical knowledge before ordering?',
    },
    answer: {
      id: 'Tidak. Ceritakan saja bisnis dan tujuan Anda, kami bantu rekomendasikan opsi yang tepat.',
      en: 'No. Just share your business and goals; we will recommend the right fit.',
    },
  },
  {
    id: 'faq-2',
    question: {
      id: 'Berapa lama pengerjaan & kapan dihitung mulai?',
      en: 'How long does delivery take and when does it start?',
    },
    answer: {
      id: 'Spark 3–5 hari kerja, Boost 5–7 hari kerja, Commerce 7–14 hari kerja, dan Signature 14–21 hari kerja. Dihitung setelah DP 50% diterima dan materi klien lengkap.',
      en: 'Spark 3–5, Boost 5–7, Commerce 7–14, and Signature 14–21 business days—counted after 50% DP receipt and complete client assets.',
    },
  },
  {
    id: 'faq-3',
    question: {
      id: 'Berapa batas revisi tiap paket?',
      en: 'What are the revision limits per package?',
    },
    answer: {
      id: 'Spark 2 kali, Boost 3 kali, Commerce 3 kali, dan Signature 4 kali sesuai ruang lingkup yang disepakati.',
      en: 'Spark 2×, Boost 3×, Commerce 3×, and Signature 4× within the agreed project scope.',
    },
  },
  {
    id: 'faq-4',
    question: {
      id: 'Bagaimana cara bayar DP 50% dan pelunasan?',
      en: 'How do the 50% DP and balance work?',
    },
    answer: {
      id: 'Untuk paket Website dan Bundling: DP 50% memulai pengerjaan, sisa 50% dilunasi sebelum penyerahan hasil akhir atau publikasi website. Paket Social Media dibayar di muka.',
      en: 'For Website and Bundles: 50% DP starts work, remaining 50% is due before handoff or go-live. Monthly Social Media is paid upfront.',
    },
  },
  {
    id: 'faq-5',
    question: {
      id: 'Apakah domain dan hosting gratis selamanya?',
      en: 'Are domain and hosting free forever?',
    },
    answer: {
      id: 'Tidak. Kami tidak mengklaim gratis selamanya. Spark memakai subdomain Arkavia, sedangkan domain/hosting tahun ke-1 memiliki biaya perpanjangan tahunan mulai tahun ke-2+.',
      en: 'No. Spark uses an Arkavia subdomain, and packages with year-1 domain/hosting require annual renewal from year 2+.',
    },
  },
  {
    id: 'faq-6',
    question: {
      id: 'Bagaimana cara memantau progres proyek?',
      en: 'How do I track project progress?',
    },
    answer: {
      id: 'Buka menu Track Order (/track) lalu masukkan kode pesanan (ARK-...) beserta email atau 4 digit terakhir WhatsApp, atau gunakan tautan pelacakan aman dari notifikasi pesanan.',
      en: 'Visit Track Order (/track) with your order code (ARK-...) plus email or last 4 WhatsApp digits, or use your tracking link.',
    },
  },
  {
    id: 'faq-7',
    question: {
      id: 'Apakah Arkavia Care dan add-on bisa langsung dibeli?',
      en: 'Can Arkavia Care and add-ons be bought directly?',
    },
    answer: {
      id: 'Belum. Saat ini ditampilkan sebagai layanan konsultasi karena biaya final disesuaikan dengan kebutuhan dan cakupan website Anda.',
      en: 'Not yet. They are consultation-only until final pricing is scoped to your website.',
    },
  },
  {
    id: 'faq-8',
    question: {
      id: 'Siapa yang menyiapkan foto & bagaimana biaya pihak ketiga?',
      en: 'Who provides photos and pays third-party fees?',
    },
    answer: {
      id: 'Foto, video mentah, logo, dan daftar harga dari klien. Saldo iklan Meta/TikTok Ads, biaya transaksi payment gateway, dan perpanjangan domain/hosting tahun ke-2+ ditanggung langsung oleh klien.',
      en: 'Clients supply photos, raw videos, logo, and prices. Ad spend, gateway fees, and year-2+ renewals are paid directly by the client.',
    },
  },
  {
    id: 'faq-9',
    question: {
      id: 'Apakah pembayaran dan notifikasi otomatis sudah aktif?',
      en: 'Are live payments and auto-notifications active?',
    },
    answer: {
      id: 'Belum. Saat ini website berjalan dalam mode prototipe lokal. Pratinjau notifikasi Email & WhatsApp sudah memisahkan tahap "Pesanan Berhasil Dibuat" dan "Pembayaran Berhasil Dikonfirmasi".',
      en: 'Not yet—this runs in local prototype mode. Email & WhatsApp previews already separate "Order Created" and "Payment Confirmed".',
    },
  },
];
