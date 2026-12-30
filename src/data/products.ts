import type { Product } from '../types';

export const PRODUCTS: Product[] = [
  // ============================================================================
  // A. BUNDLING ALL-IN-ONE (allowsDp: true)
  // ============================================================================
  {
    sku: 'BND-SPARK',
    category: 'bundling',
    name: { id: 'Arkavia Spark', en: 'Arkavia Spark' },
    stageLabel: { id: 'Starter', en: 'Starter' },
    shortTagline: {
      id: 'Langkah awal agar bisnis tampil rapi dan mudah dihubungi.',
      en: 'Clean first step so customers can find and contact you.',
    },
    idealFor: {
      id: 'UMKM baru go-digital',
      en: 'New SMEs going digital',
    },
    normalPrice: 658000,
    price: 379000,
    saveAmount: 279000,
    allowsDp: true,
    dpAmount: 189500,
    billingCycle: 'bundle_first_month',
    renewalNote: {
      id: 'Bulan ke-2+ (opsional): Rp279.000/bln untuk SMM dasar.',
      en: 'Month 2+ (optional): IDR 279,000/mo for basic SMM.',
    },
    estimatedDays: {
      id: '3–5 hari kerja (dihitung setelah DP diterima & materi klien lengkap)',
      en: '3–5 business days (counted after DP is received & client assets are complete)',
    },
    revisions: { id: '2x revisi', en: '2x revisions' },
    warranty: { id: 'Dukungan setup awal', en: 'Initial setup support' },
    features: {
      id: [
        'Web Mini 1 hal (maks. 8 produk/layanan)',
        'Tombol WhatsApp & subdomain Arkavia + SSL',
        '6 Feed/Carousel + caption & hashtag',
        '3 Highlight Cover + jadwal tayang',
      ],
      en: [
        '1-page Mini Web (max 8 items)',
        'WhatsApp CTA & Arkavia subdomain + SSL',
        '6 Feed/Carousel posts + captions & hashtags',
        '3 Highlight Covers + posting schedule',
      ],
    },
    exclusions: {
      id: [
        'Domain .com/.id kustom & hosting mandiri (biaya terpisah)',
        'Sesi foto/video lapangan (aset dari klien)',
        'Balas DM/komentar & saldo iklan',
      ],
      en: [
        'Custom .com/.id domain & dedicated hosting (separate fee)',
        'On-site photo/video shoots (client supplies assets)',
        'DM/comment replies & ad spend',
      ],
    },
    thirdPartyNotes: {
      id: 'Tidak ada klaim domain/hosting gratis selamanya. Domain .com/.id, hosting mandiri, dan perpanjangan tahunan dijelaskan terpisah sebelum pengerjaan.',
      en: 'No free-forever domain/hosting claims. Custom .com/.id domain, dedicated hosting, and annual renewals are disclosed separately before kickoff.',
    },
  },
  {
    sku: 'BND-BOOST',
    category: 'bundling',
    name: { id: 'Arkavia Boost', en: 'Arkavia Boost' },
    stageLabel: { id: 'Growth', en: 'Growth' },
    shortTagline: {
      id: 'Tarik kepercayaan pembeli dengan katalog rapi & konten rutin.',
      en: 'Build buyer trust with a neat catalog and consistent content.',
    },
    idealFor: {
      id: 'Bisnis yang ingin tampil aktif & konsisten',
      en: 'Growing brands needing steady visibility',
    },
    badge: { id: 'Paling Populer', en: 'Popular' },
    popular: true,
    normalPrice: 1648000,
    price: 989000,
    saveAmount: 659000,
    allowsDp: true,
    dpAmount: 494500,
    billingCycle: 'bundle_first_month',
    renewalNote: {
      id: 'Bulan ke-2+ (opsional): Rp549.000/bln (SMM + maintenance ringan).',
      en: 'Month 2+ (optional): IDR 549,000/mo (SMM + light upkeep).',
    },
    estimatedDays: {
      id: '5–7 hari kerja (dihitung setelah DP diterima & materi klien lengkap)',
      en: '5–7 business days (counted after DP is received & client assets are complete)',
    },
    revisions: { id: '3x revisi', en: '3x revisions' },
    warranty: { id: 'Garansi bug teknis 30 hari', en: '30-day technical bug warranty' },
    features: {
      id: [
        'Web Katalog 4 halaman (maks. 20 produk)',
        'Domain .com/.id thn ke-1*, SEO dasar & Maps',
        '12 Feed + 3 Reels ringan + 6 Story',
        'Penjadwalan tayang & laporan ringkas',
        'Garansi bug teknis 30 hari',
      ],
      en: [
        '4-page Catalog Web (max 20 items)',
        '.com/.id domain yr 1*, basic SEO & Maps',
        '12 Feeds + 3 light Reels + 6 Stories',
        'Scheduled posting & summary report',
        '30-day technical bug warranty',
      ],
    },
    exclusions: {
      id: [
        'Perpanjangan domain/hosting tahun ke-2+ (biaya tahunan terpisah)',
        'Foto/video lapangan & balas DM/komentar',
        'Saldo iklan & fitur custom di luar katalog',
      ],
      en: [
        'Year-2+ domain/hosting renewal (separate annual fee)',
        'On-site shoots & DM/comment moderation',
        'Paid ad spend & custom features beyond catalog',
      ],
    },
    thirdPartyNotes: {
      id: 'Domain & hosting tidak gratis selamanya. Estimasi biaya perpanjangan tahun ke-2+ dan kepemilikan akses diinformasikan tertulis sebelum mulai.',
      en: 'Domain and hosting are not free forever. Year-2+ renewal estimates and access ownership are confirmed in writing before kickoff.',
    },
  },
  {
    sku: 'BND-COMM',
    category: 'bundling',
    name: { id: 'Arkavia Commerce', en: 'Arkavia Commerce' },
    stageLabel: { id: 'Commerce', en: 'Commerce' },
    shortTagline: {
      id: 'Terima pesanan lebih rapi lewat keranjang belanja & konten promo.',
      en: 'Organize orders easily with a full store cart and promo content.',
    },
    idealFor: {
      id: 'Toko online dengan banyak produk',
      en: 'Online stores with many SKUs',
    },
    normalPrice: 3480000,
    price: 2290000,
    saveAmount: 1190000,
    allowsDp: true,
    dpAmount: 1145000,
    billingCycle: 'bundle_first_month',
    renewalNote: {
      id: 'Bulan ke-2+ (opsional): Rp879.000/bln (SMM + update maks. 15 item).',
      en: 'Month 2+ (optional): IDR 879,000/mo (SMM + up to 15 edits).',
    },
    estimatedDays: {
      id: '7–14 hari kerja (dihitung setelah DP diterima & materi klien lengkap)',
      en: '7–14 business days (counted after DP is received & client assets are complete)',
    },
    revisions: { id: '3x revisi', en: '3x revisions' },
    warranty: { id: 'Garansi bug teknis 45 hari', en: '45-day technical bug warranty' },
    features: {
      id: [
        'Toko Online (keranjang, varian & 50 produk)',
        'Checkout WA / Gateway*, domain .com & cloud thn 1',
        '16 Feed + 6 Reels + 12 Story promo',
        'Panduan visual & sesi training 45 menit',
        'Garansi bug teknis 45 hari',
      ],
      en: [
        'Online Store (cart, variants & 50 items)',
        'WA / Gateway* checkout, .com & cloud yr 1',
        '16 Feeds + 6 Reels + 12 promo Stories',
        'Visual guide & 45-min walkthrough',
        '45-day technical bug warranty',
      ],
    },
    exclusions: {
      id: [
        'Biaya per transaksi payment gateway (Midtrans/Xendit/Duitku)',
        'Perpanjangan domain/hosting tahun ke-2+',
        'Saldo iklan & admin balas chat/DM',
      ],
      en: [
        'Per-transaction payment gateway fees (Midtrans/Xendit/Duitku)',
        'Year-2+ domain/hosting renewal & server upgrades',
        'Ad spend & daily DM/chat replies',
      ],
    },
    thirdPartyNotes: {
      id: '*Domain & hosting tidak gratis selamanya (perpanjangan tahun ke-2+ terpisah). Integrasi payment gateway produksi hanya diaktifkan setelah akun klien, backend, dan webhook siap.',
      en: '*Domain and hosting are not free forever (year-2+ renewal billed separately). Live payment gateway integration requires client account, backend, and webhook setup.',
    },
  },
  {
    sku: 'BND-SIGN',
    category: 'bundling',
    name: { id: 'Arkavia Signature', en: 'Arkavia Signature' },
    stageLabel: { id: 'Signature', en: 'Signature' },
    shortTagline: {
      id: 'Skala kampanye penuh dengan web custom dan konten intensif.',
      en: 'Full campaign setup with custom web and high-volume content.',
    },
    idealFor: {
      id: 'Brand mapan & kampanye rutin',
      en: 'Established brands running campaigns',
    },
    normalPrice: 6380000,
    price: 4390000,
    saveAmount: 1990000,
    allowsDp: true,
    dpAmount: 2195000,
    billingCycle: 'bundle_first_month',
    renewalNote: {
      id: 'Bulan ke-2+ (opsional): Rp1.590.000/bln (retainer + optimasi).',
      en: 'Month 2+ (optional): IDR 1,590,000/mo (retainer + optimization).',
    },
    estimatedDays: {
      id: '14–21 hari kerja (dihitung setelah DP diterima & materi klien lengkap)',
      en: '14–21 business days (counted after DP is received & client assets are complete)',
    },
    revisions: { id: '4x revisi', en: '4x revisions' },
    warranty: { id: 'Garansi bug teknis 60 hari', en: '60-day technical bug warranty' },
    features: {
      id: [
        'Custom E-Commerce + 1 Campaign Page (100+ item)',
        'Domain .com/.id, cloud thn 1 & email bisnis',
        '24 Feed + 10 Reels + 20 Story terjadwal',
        'Setup Meta/TikTok Ads* & review bulanan',
        'Garansi bug teknis 60 hari',
      ],
      en: [
        'Custom E-Commerce + 1 Campaign Page (100+ items)',
        '.com/.id domain, cloud yr 1 & business email',
        '24 Feeds + 10 Reels + 20 scheduled Stories',
        'Meta/TikTok Ads setup* & monthly review',
        '60-day technical bug warranty',
      ],
    },
    exclusions: {
      id: [
        'Saldo anggaran iklan Meta/TikTok Ads',
        'Integrasi ERP/API eksternal di luar quotation',
        'Perpanjangan domain/cloud/email tahun ke-2+',
      ],
      en: [
        'Meta/TikTok Ads media spend budget',
        'External ERP/API integrations outside initial quote',
        'Year-2+ domain/cloud/email renewals',
      ],
    },
    thirdPartyNotes: {
      id: '*Domain/hosting tidak gratis selamanya (perpanjangan tahun ke-2+ terpisah). Anggaran iklan Meta/TikTok Ads dibayar langsung oleh klien ke platform iklan.',
      en: '*Domain/hosting are not free forever (year-2+ renewals billed separately). Meta/TikTok Ads spend is paid directly by the client to the ad platform.',
    },
  },

  // ============================================================================
  // B. WEBSITE SATUAN (one-time, allowsDp: true)
  // ============================================================================
  {
    sku: 'WEB-MINI',
    category: 'web',
    name: { id: 'Web Mini', en: 'Mini Website' },
    stageLabel: { id: 'Landing Page', en: 'Landing Page' },
    shortTagline: {
      id: 'Halaman informasi atau katalog ringkas satu halaman untuk jalur kontak WhatsApp.',
      en: 'Focused single-page info or catalog layout routing inquiries to WhatsApp.',
    },
    idealFor: {
      id: 'Campaign promo tunggal, profil jasa ringkas, atau tautan bio bisnis.',
      en: 'Single promo campaigns, compact service profiles, or business bio links.',
    },
    price: 359000,
    allowsDp: true,
    dpAmount: 179500,
    billingCycle: 'one_time',
    estimatedDays: { id: '3–5 hari kerja setelah DP & materi lengkap', en: '3–5 business days after DP & assets ready' },
    revisions: { id: '2x revisi', en: '2x revisions' },
    features: {
      id: [
        '1 halaman modular responsif (mobile & desktop)',
        'Input maksimal 8 item / layanan',
        'Tombol CTA langsung ke WhatsApp',
        'Subdomain Arkavia & SSL aktif',
        '2x revisi • tanpa biaya bulanan wajib',
      ],
      en: [
        '1 modular responsive page (mobile & desktop)',
        'Max 8 items / services included',
        'Direct WhatsApp CTA buttons',
        'Arkavia subdomain & active SSL',
        '2x revisions • no mandatory monthly fee',
      ],
    },
    exclusions: {
      id: ['Domain .com/.id kustom', 'Keranjang belanja & payment gateway'],
      en: ['Custom .com/.id domain', 'Shopping cart & payment gateway'],
    },
  },
  {
    sku: 'WEB-KAT',
    category: 'web',
    name: { id: 'Web Katalog', en: 'Catalog Website' },
    stageLabel: { id: 'Business & Catalog', en: 'Business & Catalog' },
    shortTagline: {
      id: 'Profil perusahaan dan katalog produk 4 halaman yang terstruktur dan mudah dipindai.',
      en: 'Structured 4-page company profile and product catalog website.',
    },
    idealFor: {
      id: 'UMKM kuliner, jasa lokal, atau toko yang ingin informasi produk rapi dalam satu tautan.',
      en: 'Food SMEs, local services, or shops organizing products in one clean link.',
    },
    badge: { id: 'Katalog 4 Hal', en: '4-Page Catalog' },
    popular: true,
    price: 949000,
    allowsDp: true,
    dpAmount: 474500,
    billingCycle: 'one_time',
    estimatedDays: { id: '5–7 hari kerja setelah DP & materi lengkap', en: '5–7 business days after DP & assets ready' },
    revisions: { id: '3x revisi', en: '3x revisions' },
    warranty: { id: 'Garansi bug 30 hari', en: '30-day bug warranty' },
    features: {
      id: [
        '4 halaman terstruktur + filter kategori produk',
        'Input maksimal 20 item',
        'Domain .com/.id tahun ke-1 (bukan gratis selamanya)',
        'Google Maps, GA dasar & struktur SEO on-page',
        '3x revisi • Garansi bug 30 hari',
      ],
      en: [
        '4 structured pages + product category filters',
        'Max 20 items included',
        '.com/.id domain year 1 (not free forever)',
        'Google Maps, basic GA & on-page SEO structure',
        '3x revisions • 30-day bug warranty',
      ],
    },
    exclusions: {
      id: ['Perpanjangan domain tahun ke-2+', 'Fitur login member / keranjang transaksi'],
      en: ['Year-2+ domain renewal', 'Member login / transaction cart'],
    },
  },
  {
    sku: 'WEB-ECOM',
    category: 'web',
    name: { id: 'Web Toko Online', en: 'Online Store Web' },
    stageLabel: { id: 'Catalog & Cart', en: 'Catalog & Cart' },
    shortTagline: {
      id: 'Website toko online dengan keranjang, varian produk, dan alur checkout terstruktur.',
      en: 'Online store website with cart, variants, and structured checkout flow.',
    },
    idealFor: {
      id: 'Brand dengan banyak SKU yang membutuhkan navigasi kategori dan ringkasan pesanan.',
      en: 'Multi-SKU brands needing category navigation and clean order summaries.',
    },
    price: 2190000,
    allowsDp: true,
    dpAmount: 1095000,
    billingCycle: 'one_time',
    estimatedDays: { id: '7–14 hari kerja setelah DP & materi lengkap', en: '7–14 business days after DP & assets ready' },
    revisions: { id: '3x revisi', en: '3x revisions' },
    warranty: { id: 'Garansi bug 45 hari', en: '45-day bug warranty' },
    features: {
      id: [
        'Keranjang belanja, varian, stok & 50 produk awal',
        'Alur WA invoice / Payment Gateway* & kupon',
        'Domain .com + cloud hosting thn ke-1 (bukan gratis selamanya)',
        'Sesi panduan pengelolaan toko 45 menit',
        '3x revisi • Garansi bug 45 hari',
      ],
      en: [
        'Shopping cart, variants, stock & 50 initial products',
        'WA invoice / Payment Gateway* flow & coupons',
        '.com domain + cloud hosting year 1 (not free forever)',
        '45-min online store walkthrough',
        '3x revisions • 45-day bug warranty',
      ],
    },
    exclusions: {
      id: ['Tarif transaksi pihak ketiga payment gateway', 'Perpanjangan domain/cloud tahun ke-2+'],
      en: ['Third-party payment gateway transaction fees', 'Year-2+ domain/cloud renewals'],
    },
  },
  {
    sku: 'WEB-CUST',
    category: 'web',
    name: { id: 'Web Custom E-Comm', en: 'Custom E-Comm Web' },
    stageLabel: { id: 'Custom Scope', en: 'Custom Scope' },
    shortTagline: {
      id: 'Struktur khusus untuk katalog besar dan kebutuhan halaman kampanye tambahan.',
      en: 'Tailored structure for larger catalogs and dedicated campaign pages.',
    },
    idealFor: {
      id: 'Bisnis dengan alur pengguna atau kebutuhan desain yang melampaui template standar.',
      en: 'Businesses with user flows or design needs beyond standard templates.',
    },
    price: 3990000,
    allowsDp: true,
    dpAmount: 1995000,
    billingCycle: 'one_time',
    estimatedDays: { id: '14–21 hari kerja setelah DP & materi lengkap', en: '14–21 business days after DP & assets ready' },
    revisions: { id: '4x revisi', en: '4x revisions' },
    warranty: { id: 'Garansi bug 60 hari', en: '60-day bug warranty' },
    features: {
      id: [
        'Desain eksklusif + 1 Campaign Landing Page',
        'Kapasitas 100+ item, upsell & wishlist',
        'Domain .com/.id + cloud hosting thn ke-1 & Pixel/GTM',
        'Sesi panduan pengelolaan & dokumentasi akses',
        '4x revisi • Garansi bug 60 hari',
      ],
      en: [
        'Exclusive design + 1 Campaign Landing Page',
        '100+ product capacity, upsell & wishlist',
        '.com/.id domain + cloud hosting year 1 & Pixel/GTM',
        'Handover walkthrough & access documentation',
        '4x revisions • 60-day bug warranty',
      ],
    },
    exclusions: {
      id: ['Integrasi API/ERP eksternal di luar quotation', 'Perpanjangan domain/hosting tahun ke-2+'],
      en: ['External API/ERP integrations outside quote', 'Year-2+ domain/hosting renewals'],
    },
  },

  // ============================================================================
  // C. SOCIAL MEDIA MANAGEMENT SATUAN (monthly, allowsDp: false)
  // ============================================================================
  {
    sku: 'SMM-STR',
    category: 'smm',
    name: { id: 'SMM Starter', en: 'SMM Starter' },
    stageLabel: { id: 'Starter', en: 'Starter' },
    shortTagline: {
      id: 'Menjaga konsistensi dasar feed Instagram setiap bulan.',
      en: 'Maintaining baseline Instagram feed consistency every month.',
    },
    idealFor: {
      id: 'Bisnis yang ingin jadwal posting rapi tanpa merekrut desainer internal.',
      en: 'Businesses wanting steady posting without hiring an in-house designer.',
    },
    price: 299000,
    price3Months: 807000,
    allowsDp: false,
    billingCycle: 'monthly',
    revisions: { id: '1x revisi minor per batch', en: '1x minor revision per batch' },
    features: {
      id: [
        'Platform: Instagram (6 Feed/Carousel, maks. 3 slide)',
        'Caption terarah + riset 10 hashtag',
        '3 Highlight Cover + kalender jadwal tayang',
        '1x revisi minor per batch persetujuan',
      ],
      en: [
        'Platform: Instagram (6 Feed/Carousel, max 3 slides)',
        'Structured captions + 10 researched hashtags',
        '3 Highlight Covers + posting schedule calendar',
        '1x minor revision per approval batch',
      ],
    },
    exclusions: {
      id: ['Foto/video lapangan (aset dari klien)', 'Balas DM/komentar & biaya iklan'],
      en: ['On-site shoots (client provides assets)', 'DM/comment replies & ad spend'],
    },
  },
  {
    sku: 'SMM-GRW',
    category: 'smm',
    name: { id: 'SMM Growth', en: 'SMM Growth' },
    stageLabel: { id: 'Growth', en: 'Growth' },
    shortTagline: {
      id: 'Kombinasi feed, Reels ringan, dan Story untuk komunikasi brand yang konsisten.',
      en: 'Balanced feed, light Reels, and Story mix for consistent brand communication.',
    },
    idealFor: {
      id: 'Brand aktif di Instagram/TikTok yang ingin perencanaan konten bulanan terstruktur.',
      en: 'Active Instagram/TikTok brands wanting structured monthly content planning.',
    },
    badge: { id: 'Tahap Growth', en: 'Growth Stage' },
    popular: true,
    price: 699000,
    price3Months: 1887000,
    allowsDp: false,
    billingCycle: 'monthly',
    revisions: { id: '2x revisi minor per batch', en: '2x minor revisions per batch' },
    features: {
      id: [
        '12 Feed/Carousel desain konsisten',
        '3 video Reels/TikTok (edit ringan 15–30 dtk)',
        '6 Story interaktif terjadwal',
        'Auto-publish + laporan performa bulanan ringkas',
      ],
      en: [
        '12 consistently designed Feed/Carousel posts',
        '3 Reels/TikTok videos (light edit 15–30s)',
        '6 scheduled interactive Stories',
        'Auto-publish + concise monthly summary report',
      ],
    },
    exclusions: {
      id: ['Talent/shooting offline (aset video dari klien)', 'Community management / balas DM & iklan'],
      en: ['Talent/offline shoots (raw video from client)', 'Community management / DMs & ad spend'],
    },
  },
  {
    sku: 'SMM-ACT',
    category: 'smm',
    name: { id: 'SMM Active', en: 'SMM Active' },
    stageLabel: { id: 'Active', en: 'Active' },
    shortTagline: {
      id: 'Pendekatan 4 pilar konten untuk edukasi produk, brand story, dan promosi.',
      en: '4-pillar content strategy balancing education, brand story, and promos.',
    },
    idealFor: {
      id: 'Bisnis dengan jadwal kampanye rutin yang membutuhkan variasi format konten.',
      en: 'Businesses running regular campaigns needing diverse content formats.',
    },
    price: 1290000,
    price3Months: 3483000,
    allowsDp: false,
    billingCycle: 'monthly',
    revisions: { id: '3x revisi minor per batch', en: '3x minor revisions per batch' },
    features: {
      id: [
        '16 Feed/Carousel terbagi 4 pilar konten',
        '6 Reels/TikTok dengan struktur hook jelas',
        '12 Story promo, edukasi & informasi produk',
        'Audit bio, 5 highlight & evaluasi bulanan',
      ],
      en: [
        '16 Feed/Carousel posts across 4 content pillars',
        '6 Reels/TikTok videos with clear hooks',
        '12 promo, education & product-info Stories',
        'Bio audit, 5 highlights & monthly evaluation',
      ],
    },
    exclusions: {
      id: ['Balas DM/komentar harian', 'Biaya iklan Meta/TikTok Ads'],
      en: ['Daily DM/comment replies', 'Meta/TikTok Ads media budget'],
    },
  },
  {
    sku: 'SMM-PRO',
    category: 'smm',
    name: { id: 'SMM Pro Campaign', en: 'SMM Pro Campaign' },
    stageLabel: { id: 'Campaign', en: 'Campaign' },
    shortTagline: {
      id: 'Produksi konten intensif disertai setup kampanye iklan berbayar.',
      en: 'Intensive content production paired with paid campaign setup.',
    },
    idealFor: {
      id: 'Brand dengan kebutuhan volume konten tinggi dan agenda promosi musiman.',
      en: 'Brands with higher content volume and seasonal promotion calendars.',
    },
    price: 2390000,
    price3Months: 6453000,
    allowsDp: false,
    billingCycle: 'monthly',
    revisions: { id: '3x revisi terstruktur', en: '3x structured revisions' },
    features: {
      id: [
        '24 Feed/Carousel siap kampanye',
        '10 Reels/TikTok lengkap skrip & arahan',
        '20 Story harian terjadwal',
        'Setup iklan Meta/TikTok* + review call bulanan',
      ],
      en: [
        '24 campaign-ready Feed/Carousel posts',
        '10 Reels/TikTok videos with script & direction',
        '20 scheduled daily Stories',
        'Meta/TikTok Ads setup* + monthly review call',
      ],
    },
    exclusions: {
      id: ['Saldo iklan Meta/TikTok Ads (dibayar klien)', 'Syuting lapangan di luar materi digital klien'],
      en: ['Meta/TikTok Ads spend (paid by client)', 'On-location shoots outside client assets'],
    },
  },

  // ============================================================================
  // D. ARKAVIA CARE & ADD-ON (Konsultasi — Belum Tersedia untuk Pembelian Langsung)
  // ============================================================================
  {
    sku: 'ADD-CARE1',
    category: 'addon',
    availability: 'consultation',
    priceLabel: { id: 'Via Konsultasi', en: 'By Consultation' },
    name: { id: 'Arkavia Care Basic', en: 'Arkavia Care Basic' },
    stageLabel: { id: 'Maintenance', en: 'Maintenance' },
    shortTagline: {
      id: 'Perawatan dasar agar website tetap terpantau dan aman setelah rilis.',
      en: 'Baseline upkeep so your website stays monitored after launch.',
    },
    idealFor: {
      id: 'Website profil atau katalog yang membutuhkan cek rutin dan update ringan berkala.',
      en: 'Profile or catalog websites needing routine checks and periodic light edits.',
    },
    badge: { id: 'Layanan Konsultasi', en: 'Consultation Only' },
    price: 0,
    allowsDp: false,
    billingCycle: 'monthly',
    features: {
      id: [
        'Pemeriksaan dasar ketersediaan situs, SSL & backup terjadwal',
        'Update konten ringan terbatas (teks, harga, atau gambar kecil)',
        'Laporan ringkas status website bulanan',
        'Waktu respons hari kerja (Senin–Jumat)',
      ],
      en: [
        'Baseline uptime, SSL checks & scheduled backups',
        'Limited light content updates (text, prices, minor images)',
        'Concise monthly website status note',
        'Business-day response window (Mon–Fri)',
      ],
    },
    exclusions: {
      id: [
        'Penambahan fitur baru atau redesign halaman',
        'Biaya perpanjangan domain, hosting & lisensi pihak ketiga',
      ],
      en: [
        'New feature development or page redesigns',
        'Third-party domain, hosting & license renewals',
      ],
    },
    thirdPartyNotes: {
      id: 'Harga final disesuaikan dengan kompleksitas website. Saat ini tersedia melalui konsultasi (belum tersedia untuk pembelian langsung).',
      en: 'Final pricing depends on site complexity. Currently consultation-only (not yet available for direct checkout).',
    },
  },
  {
    sku: 'ADD-CARE3',
    category: 'addon',
    availability: 'consultation',
    priceLabel: { id: 'Via Konsultasi', en: 'By Consultation' },
    name: { id: 'Arkavia Care Growth', en: 'Arkavia Care Growth' },
    stageLabel: { id: 'Maintenance', en: 'Maintenance' },
    shortTagline: {
      id: 'Cakupan Care Basic ditambah kuota update katalog & banner promo berkala.',
      en: 'Care Basic scope plus a regular quota for catalog updates and promo banners.',
    },
    idealFor: {
      id: 'Toko atau bisnis yang rutin mengganti harga, katalog, dan banner musiman.',
      en: 'Shops or businesses updating prices, catalogs, and seasonal banners regularly.',
    },
    badge: { id: 'Layanan Konsultasi', en: 'Consultation Only' },
    price: 0,
    allowsDp: false,
    billingCycle: 'monthly',
    features: {
      id: [
        'Seluruh cakupan Arkavia Care Basic',
        'Kuota update produk, harga, dan stok secara terjadwal',
        'Penyesuaian banner promo musiman sesuai brief',
        'Evaluasi ringan kecepatan & tampilan mobile',
      ],
      en: [
        'Full Arkavia Care Basic coverage',
        'Scheduled product, price, and stock update quota',
        'Seasonal promo banner updates per brief',
        'Light mobile usability and speed review',
      ],
    },
    exclusions: {
      id: [
        'Fitur custom baru & perombakan desain total',
        'Biaya perpanjangan domain/hosting tahunan',
      ],
      en: [
        'New custom features & full redesigns',
        'Annual domain/hosting renewals',
      ],
    },
    thirdPartyNotes: {
      id: 'Belum tersedia untuk pembelian langsung. Diskusikan kebutuhan kuota update bulanan untuk mendapatkan penawaran tertulis.',
      en: 'Not available for direct purchase yet. Discuss your monthly update quota for a written quotation.',
    },
  },
  {
    sku: 'ADD-CAREPRO',
    category: 'addon',
    availability: 'consultation',
    priceLabel: { id: 'Via Konsultasi', en: 'By Consultation' },
    name: { id: 'Arkavia Care Pro', en: 'Arkavia Care Pro' },
    stageLabel: { id: 'Priority Support', en: 'Priority Support' },
    shortTagline: {
      id: 'Dukungan perawatan prioritas untuk toko online aktif dan website skala lebih besar.',
      en: 'Priority upkeep support for active online stores and larger websites.',
    },
    idealFor: {
      id: 'Bisnis dengan katalog besar atau halaman kampanye yang membutuhkan pemantauan lebih rapat.',
      en: 'Businesses running larger catalogs or campaign pages needing closer monitoring.',
    },
    badge: { id: 'Layanan Konsultasi', en: 'Consultation Only' },
    price: 0,
    allowsDp: false,
    billingCycle: 'monthly',
    features: {
      id: [
        'Seluruh cakupan Care Basic & Growth dengan prioritas antrean',
        'Evaluasi performa berkala & saran optimasi struktural',
        'Koordinasi teknis ketika ada kendala integrasi pihak ketiga',
        'Sesi review kebutuhan sesuai jadwal yang disepakati',
      ],
      en: [
        'Full Care Basic & Growth scope with priority queue handling',
        'Periodic performance reviews & structural optimization notes',
        'Technical coordination for third-party integration issues',
        'Scheduled review check-ins as agreed',
      ],
    },
    exclusions: {
      id: [
        'Pengembangan modul besar di luar ruang lingkup kontrak',
        'Biaya server/cloud upgrade, domain, dan saldo iklan',
      ],
      en: [
        'Major module builds outside contract scope',
        'Server/cloud upgrades, domains, and ad spend',
      ],
    },
    thirdPartyNotes: {
      id: 'Harga dan SLA final ditetapkan berdasarkan audit awal website melalui konsultasi.',
      en: 'Final pricing and SLA are set following an initial website review during consultation.',
    },
  },
  {
    sku: 'ADD-SEAS',
    category: 'addon',
    availability: 'consultation',
    priceLabel: { id: 'Via Konsultasi', en: 'By Consultation' },
    name: { id: 'Seasonal Campaign Page', en: 'Seasonal Campaign Page' },
    stageLabel: { id: 'Campaign Add-On', en: 'Campaign Add-On' },
    shortTagline: {
      id: 'Landing page sementara untuk promo musiman atau peluncuran produk bisnis Anda.',
      en: 'Temporary landing page for seasonal promos or product launches.',
    },
    badge: { id: 'Layanan Konsultasi', en: 'Consultation Only' },
    price: 0,
    allowsDp: false,
    billingCycle: 'one_time',
    features: {
      id: [
        '1 landing page promo (Ramadan/Lebaran/11.11/12.12)',
        'Terhubung ke WhatsApp atau katalog aktif',
        'Timeline dikonfirmasi setelah brief & materi promo lengkap',
      ],
      en: [
        '1 flash promo LP (Ramadan/Eid/11.11/12.12)',
        'Connected to WhatsApp or active catalog',
        'Timeline confirmed once brief & promo assets are complete',
      ],
    },
    exclusions: {
      id: ['Saldo iklan kampanye & domain terpisah', 'Pemotretan produk baru'],
      en: ['Campaign ad spend & separate domain', 'New product photography'],
    },
    thirdPartyNotes: {
      id: 'Belum tersedia untuk pembelian langsung. Estimasi biaya ditentukan setelah meninjau cakupan halaman kampanye.',
      en: 'Not yet available for direct checkout. Pricing is quoted after reviewing campaign page scope.',
    },
  },
  {
    sku: 'ADD-CRED',
    category: 'addon',
    availability: 'consultation',
    priceLabel: { id: 'Via Konsultasi', en: 'By Consultation' },
    name: { id: 'Creative Credit Pack', en: 'Creative Credit Pack' },
    stageLabel: { id: 'Creative Design', en: 'Creative Design' },
    shortTagline: {
      id: 'Kuota desain promosi & sosial media fleksibel tanpa kontrak bulanan.',
      en: 'Flexible promotional and social design credits with no monthly lock-in.',
    },
    badge: { id: 'Layanan Konsultasi', en: 'Consultation Only' },
    price: 0,
    allowsDp: false,
    billingCycle: 'one_time',
    features: {
      id: [
        'Kuota desain (Feed, Story, atau materi promo) sesuai kebutuhan',
        'Masa aktif saldo disepakati dalam quotation tertulis',
        'Cocok untuk jadwal promosi fluktuatif',
      ],
      en: [
        'Flexible design credit pool (Feed, Story, or promo assets)',
        'Credit validity window defined in written quote',
        'Ideal for fluctuating promotional schedules',
      ],
    },
    exclusions: {
      id: ['Produksi video lapangan / talent', 'Biaya cetak materi offline'],
      en: ['On-location video shoots / talent', 'Offline print production'],
    },
    thirdPartyNotes: {
      id: 'Tersedia melalui konsultasi sesuai kapasitas produksi tim dan jumlah kebutuhan desain.',
      en: 'Available by consultation based on team capacity and requested design volume.',
    },
  },
  {
    sku: 'ADD-FLSH',
    category: 'addon',
    availability: 'consultation',
    priceLabel: { id: 'Via Konsultasi', en: 'By Consultation' },
    name: { id: 'Flash Pack Tanggal Cantik', en: 'Double-Date Flash Pack' },
    stageLabel: { id: 'Creative Design', en: 'Creative Design' },
    shortTagline: {
      id: 'Paket desain kilat untuk kebutuhan kampanye musiman klien aktif.',
      en: 'Quick design pack for seasonal campaigns of active clients.',
    },
    badge: { id: 'Layanan Konsultasi', en: 'Consultation Only' },
    price: 0,
    allowsDp: false,
    billingCycle: 'one_time',
    features: {
      id: [
        'Poster Feed promo kilat sesuai jumlah yang disepakati',
        'Desain Story countdown & ajakan bertindak (CTA)',
        'Jadwal pengerjaan mengikuti antrean produksi & kesiapan materi',
      ],
      en: [
        'Flash promo Feed posters per agreed count',
        'Countdown & CTA Story designs',
        'Turnaround follows production queue & asset readiness',
      ],
    },
    exclusions: {
      id: ['Saldo iklan berbayar', 'Copywriting iklan di luar materi poster'],
      en: ['Paid ad spend', 'Ad copy outside poster creatives'],
    },
    thirdPartyNotes: {
      id: 'Belum tersedia untuk pembelian langsung. Hubungi kami melalui konsultasi untuk memeriksa ketersediaan slot kampanye.',
      en: 'Not available for direct purchase yet. Consult with us to confirm campaign slot availability.',
    },
  },
];

export const getProductBySku = (sku: string): Product | undefined =>
  PRODUCTS.find((p) => p.sku === sku);
