import type { Locale } from '../types';

export type ConsultServiceId =
  | 'web'
  | 'smm'
  | 'bundling'
  | 'care'
  | 'creative'
  | 'custom';

export interface ConsultServiceOption {
  id: ConsultServiceId;
  value: string;
  label: { id: string; en: string };
  shortDesc: { id: string; en: string };
  hasPackages: boolean;
  recommendedSkus: string[];
}

export interface ConsultNeedQuestion {
  key: 'goal' | 'currentAsset' | 'platform' | 'assetReadiness' | 'scopeType' | 'timeline';
  label: { id: string; en: string };
  options: { id: string[]; en: string[] };
}

export const CONSULT_SERVICES: ConsultServiceOption[] = [
  {
    id: 'bundling',
    value: 'Bundling Website + Social Media',
    label: { id: 'Website + Social Media', en: 'Website + Social Media' },
    shortDesc: { id: 'Paket terpadu satu pintu', en: 'All-in-one synced setup' },
    hasPackages: true,
    recommendedSkus: ['BND-SPARK', 'BND-BOOST', 'BND-COMM', 'BND-SIGN'],
  },
  {
    id: 'web',
    value: 'Website Development',
    label: { id: 'Website Development', en: 'Website Development' },
    shortDesc: { id: 'Profil, katalog, atau toko online', en: 'Profile, catalog, or online store' },
    hasPackages: true,
    recommendedSkus: ['WEB-MINI', 'WEB-KAT', 'WEB-ECOM', 'WEB-CUST'],
  },
  {
    id: 'smm',
    value: 'Social Media Management',
    label: { id: 'Social Media Management', en: 'Social Media Management' },
    shortDesc: { id: 'Konten rutin & jadwal tayang', en: 'Planned content & publishing' },
    hasPackages: true,
    recommendedSkus: ['SMM-STR', 'SMM-GRW', 'SMM-ACT', 'SMM-PRO'],
  },
  {
    id: 'care',
    value: 'Arkavia Care / Maintenance',
    label: { id: 'Arkavia Care & Maintenance', en: 'Arkavia Care & Maintenance' },
    shortDesc: { id: 'Perawatan web (via konsultasi)', en: 'Site upkeep (consultation)' },
    hasPackages: false,
    recommendedSkus: [],
  },
  {
    id: 'creative',
    value: 'Creative Design (Add-On)',
    label: { id: 'Desain Kreatif / Promo', en: 'Creative / Promo Design' },
    shortDesc: { id: 'Materi kampanye & add-on', en: 'Campaign visuals & add-ons' },
    hasPackages: false,
    recommendedSkus: [],
  },
  {
    id: 'custom',
    value: 'Custom Scope',
    label: { id: 'Kebutuhan Custom', en: 'Custom Scope' },
    shortDesc: { id: 'Fitur khusus & penawaran tertulis', en: 'Tailored features & quote' },
    hasPackages: false,
    recommendedSkus: [],
  },
];

export function resolveServiceOption(initialService?: string): ConsultServiceOption {
  if (!initialService) return CONSULT_SERVICES[0];
  const lower = initialService.toLowerCase();
  const exact = CONSULT_SERVICES.find((s) => s.value.toLowerCase() === lower);
  if (exact) return exact;
  if (lower.includes('care') || lower.includes('maintenance')) return CONSULT_SERVICES[3];
  if (lower.includes('creative') || lower.includes('desain')) return CONSULT_SERVICES[4];
  if (lower.includes('custom')) return CONSULT_SERVICES[5];
  if (lower.includes('bundl')) return CONSULT_SERVICES[0];
  if (lower.includes('social') || lower.includes('smm') || lower.includes('sosmed')) {
    return CONSULT_SERVICES[2];
  }
  if (lower.includes('web')) return CONSULT_SERVICES[1];
  return CONSULT_SERVICES[0];
}

export function getFlowSteps(serviceId: ConsultServiceId): Array<'service' | 'needs' | 'package' | 'brief'> {
  const opt = CONSULT_SERVICES.find((s) => s.id === serviceId);
  if (opt?.hasPackages) {
    return ['service', 'needs', 'package', 'brief'];
  }
  return ['service', 'needs', 'brief'];
}

export function getQuestionsForService(serviceId: ConsultServiceId): ConsultNeedQuestion[] {
  const timelineQuestion: ConsultNeedQuestion = {
    key: 'timeline',
    label: { id: 'Kapan target mulai?', en: 'Preferred start window?' },
    options: {
      id: ['Secepatnya', '2–4 minggu lagi', '1–2 bulan lagi', 'Masih eksplorasi'],
      en: ['As soon as possible', 'In 2–4 weeks', 'In 1–2 months', 'Just exploring'],
    },
  };

  if (serviceId === 'web') {
    return [
      {
        key: 'goal',
        label: { id: 'Tujuan utama website?', en: 'Main website goal?' },
        options: {
          id: ['Profil & katalog ke WA', 'Landing page promo', 'Toko online dengan keranjang', 'Fitur khusus / booking'],
          en: ['Profile & WhatsApp catalog', 'Promo landing page', 'Online store with cart', 'Custom / booking flow'],
        },
      },
      {
        key: 'currentAsset',
        label: { id: 'Kondisi website saat ini?', en: 'Current website status?' },
        options: {
          id: ['Belum punya website', 'Sudah ada, ingin dirapikan', 'Punya domain saja'],
          en: ['No website yet', 'Have one, need a refresh', 'Already own a domain'],
        },
      },
      timelineQuestion,
    ];
  }

  if (serviceId === 'smm') {
    return [
      {
        key: 'platform',
        label: { id: 'Platform prioritas?', en: 'Priority platform?' },
        options: {
          id: ['Instagram saja', 'Instagram & TikTok', 'TikTok fokus video'],
          en: ['Instagram only', 'Instagram & TikTok', 'TikTok video focus'],
        },
      },
      {
        key: 'goal',
        label: { id: 'Fokus konten bulanan?', en: 'Monthly content focus?' },
        options: {
          id: ['Tampil rapi & konsisten', 'Edukasi & interaksi', 'Dukung promo & penjualan'],
          en: ['Clean & consistent feed', 'Education & engagement', 'Promo & sales push'],
        },
      },
      {
        key: 'assetReadiness',
        label: { id: 'Kesiapan foto/video produk?', en: 'Product photo/video readiness?' },
        options: {
          id: ['Sudah siap', 'Sebagian tersedia', 'Belum sempat menyiapkan'],
          en: ['Ready to share', 'Partially ready', 'Not prepared yet'],
        },
      },
    ];
  }

  if (serviceId === 'bundling') {
    return [
      {
        key: 'goal',
        label: { id: 'Tahap bisnis Anda saat ini?', en: 'Your current business stage?' },
        options: {
          id: ['Baru mulai go-digital', 'Sudah jalan, ingin rapi', 'Siap terima order online', 'Scale & kampanye rutin'],
          en: ['Just going digital', 'Active, needs polish', 'Ready for online orders', 'Scaling & campaigns'],
        },
      },
      {
        key: 'assetReadiness',
        label: { id: 'Kesiapan logo & foto produk?', en: 'Logo & product assets?' },
        options: {
          id: ['Lengkap & siap', 'Sebagian siap', 'Perlu panduan persiapan'],
          en: ['Complete & ready', 'Partially ready', 'Need prep guidance'],
        },
      },
      timelineQuestion,
    ];
  }

  if (serviceId === 'care') {
    return [
      {
        key: 'scopeType',
        label: { id: 'Kebutuhan perawatan utama?', en: 'Main maintenance need?' },
        options: {
          id: ['Cek rutin & backup', 'Update harga/katalog rutin', 'Banner promo musiman', 'Evaluasi & optimasi'],
          en: ['Routine check & backup', 'Price/catalog updates', 'Seasonal promo banners', 'Review & optimization'],
        },
      },
      {
        key: 'currentAsset',
        label: { id: 'Jenis website saat ini?', en: 'Current website type?' },
        options: {
          id: ['Landing page / profil', 'Katalog produk', 'Toko online aktif'],
          en: ['Landing page / profile', 'Product catalog', 'Active online store'],
        },
      },
      timelineQuestion,
    ];
  }

  if (serviceId === 'creative') {
    return [
      {
        key: 'scopeType',
        label: { id: 'Jenis desain yang dibutuhkan?', en: 'Type of design needed?' },
        options: {
          id: ['Poster promo / feed', 'Story & kampanye musiman', 'Asset visual brand ringkas', 'Kuota desain fleksibel'],
          en: ['Promo / feed posters', 'Story & seasonal pack', 'Simple brand assets', 'Flexible design pack'],
        },
      },
      {
        key: 'assetReadiness',
        label: { id: 'Materi teks & foto?', en: 'Copy & photo assets?' },
        options: {
          id: ['Sudah siap', 'Sedang disiapkan'],
          en: ['Ready now', 'In progress'],
        },
      },
      timelineQuestion,
    ];
  }

  // custom
  return [
    {
      key: 'scopeType',
      label: { id: 'Gambaran kebutuhan custom?', en: 'Custom project type?' },
      options: {
        id: ['Website & alur booking', 'Katalog / fitur khusus', 'Landing page kampanye', 'Kombinasi fleksibel'],
        en: ['Website & booking flow', 'Custom catalog/features', 'Campaign landing page', 'Flexible combination'],
      },
    },
    timelineQuestion,
  ];
}

export function recommendSkuForAnswers(
  serviceId: ConsultServiceId,
  answers: Partial<Record<ConsultNeedQuestion['key'], string>>
): string | null {
  if (serviceId === 'bundling') {
    const goal = (answers.goal || '').toLowerCase();
    if (goal.includes('baru') || goal.includes('just')) return 'BND-SPARK';
    if (goal.includes('siap terima') || goal.includes('online orders')) return 'BND-COMM';
    if (goal.includes('scale') || goal.includes('scaling')) return 'BND-SIGN';
    return 'BND-BOOST';
  }
  if (serviceId === 'web') {
    const goal = (answers.goal || '').toLowerCase();
    if (goal.includes('landing')) return 'WEB-MINI';
    if (goal.includes('toko') || goal.includes('store')) return 'WEB-ECOM';
    if (goal.includes('khusus') || goal.includes('custom')) return 'WEB-CUST';
    return 'WEB-KAT';
  }
  if (serviceId === 'smm') {
    const goal = (answers.goal || '').toLowerCase();
    const plat = (answers.platform || '').toLowerCase();
    if (goal.includes('promo') || goal.includes('sales')) return 'SMM-ACT';
    if (plat.includes('saja') || plat.includes('only')) return 'SMM-STR';
    return 'SMM-GRW';
  }
  return null;
}

export function buildAdaptiveWaMessage(
  locale: Locale,
  params: {
    serviceLabel: string;
    selectedPackageName?: string;
    answers: Partial<Record<ConsultNeedQuestion['key'], string>>;
    name: string;
    businessName: string;
    budget?: string;
    notes?: string;
  }
): string {
  const answerSummary = Object.values(params.answers).filter(Boolean).join(', ');
  if (locale === 'en') {
    return [
      `Hi Arkavia, I would like to discuss ${params.serviceLabel}.`,
      params.selectedPackageName ? `Package option: ${params.selectedPackageName}.` : '',
      params.businessName ? `Business: ${params.businessName} (${params.name}).` : '',
      answerSummary ? `Needs: ${answerSummary}.` : '',
      params.budget ? `Budget range: ${params.budget}.` : '',
      params.notes ? `Notes: ${params.notes}` : '',
    ]
      .filter(Boolean)
      .join(' ');
  }
  return [
    `Halo Arkavia, saya ingin berdiskusi tentang ${params.serviceLabel}.`,
    params.selectedPackageName ? `Paket pilihan: ${params.selectedPackageName}.` : '',
    params.businessName ? `Bisnis: ${params.businessName} (${params.name}).` : '',
    answerSummary ? `Kebutuhan: ${answerSummary}.` : '',
    params.budget ? `Kisaran anggaran: ${params.budget}.` : '',
    params.notes ? `Catatan: ${params.notes}` : '',
  ]
    .filter(Boolean)
    .join(' ');
}
