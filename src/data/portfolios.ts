import type { PortfolioItem } from '../types';

export const PORTFOLIOS: PortfolioItem[] = [
  {
    id: 'kopi-senja',
    category: 'web',
    featured: true,
    statusType: 'concept',
    skuRef: 'BND-BOOST',
    consultServiceValue: 'Website Development',
    previewTheme: 'vermilion',
    demoLabel: { id: 'Concept Project', en: 'Concept Project' },
    title: {
      id: 'Kopi Senja — A Digital Home for a Local Coffee Brand',
      en: 'Kopi Senja — A Digital Home for a Local Coffee Brand',
    },
    clientType: { id: 'Food & Beverage', en: 'Food & Beverage' },
    servicesLabel: {
      id: 'Website Development, UI/UX Design',
      en: 'Website Development, UI/UX Design',
    },
    summary: {
      id: 'Konsep website profil dan katalog untuk kedai kopi lokal yang menyajikan menu, suasana, lokasi, dan jalur pemesanan dalam satu pengalaman digital.',
      en: 'Website profile and catalog concept for a local coffee shop unifying menu, atmosphere, location, and WhatsApp ordering in one digital flow.',
    },
    clientContext: {
      id: 'Skenario fiktif (Concept Project) untuk mengilustrasikan kebutuhan kedai kopi lokal dalam menyatukan informasi bisnis. Bukan proyek klien nyata dan tidak memuat angka performa fiktif.',
      en: 'Fictional scenario (Concept Project) illustrating how a local coffee shop can centralize business info. Not a real client project and contains no fabricated metrics.',
    },
    challenge: {
      id: 'Dalam skenario konsep ini, informasi menu, lokasi, dan promo tersebar di beberapa unggahan media sosial sehingga pengunjung baru perlu mencari dari banyak tempat.',
      en: 'In this concept scenario, menu details, locations, and promos are scattered across multiple social posts, forcing new visitors to search across channels.',
    },
    goals: {
      id: [
        'Menyatukan informasi menu, jam operasional, dan lokasi dalam satu halaman.',
        'Menyediakan jalur pemesanan atau pertanyaan yang jelas ke WhatsApp.',
        'Menciptakan kesan visual kedai yang hangat dan konsisten di perangkat mobile.',
      ],
      en: [
        'Centralize menu, opening hours, and location details on one site.',
        'Provide a clear ordering and inquiry pathway to WhatsApp.',
        'Deliver a warm, consistent mobile-first visual experience.',
      ],
    },
    strategy: {
      id: 'Menyusun website sebagai pusat informasi utama yang menggabungkan profil singkat kedai, navigasi menu/katalog, jam operasional, dan tombol pemesanan langsung.',
      en: 'Position the website as a central information hub combining brand story, categorized menu/catalog, opening hours, and direct order CTAs.',
    },
    visualDirection: {
      id: [
        'Hero dengan suasana kedai dan headline ringkas.',
        'Palet warm brown, cream, dan charcoal.',
        'Menu/katalog minuman yang mudah dipindai.',
        'Informasi lokasi, jam operasional & CTA WhatsApp.',
      ],
      en: [
        'Hero showcasing shop atmosphere with a concise headline.',
        'Warm brown, cream, and charcoal color palette.',
        'Easy-to-scan beverage menu and catalog.',
        'Location, operating hours & WhatsApp CTA.',
      ],
    },
    solution: {
      id: 'Website profil dan katalog responsif dengan struktur menu terorganisir, detail lokasi, CTA pemesanan WhatsApp, serta struktur dasar on-page SEO.',
      en: 'Responsive profile and catalog website with organized menu structure, location info, WhatsApp order CTA, and foundational on-page SEO.',
    },
    deliverables: {
      id: [
        'Responsive business website',
        'Menu / catalog section',
        'Location and operating hours',
        'WhatsApp order CTA',
        'Basic on-page SEO structure',
      ],
      en: [
        'Responsive business website',
        'Menu / catalog section',
        'Location and operating hours',
        'WhatsApp order CTA',
        'Basic on-page SEO structure',
      ],
    },
    metricsNote: {
      id: 'Intended outcome: mempermudah pengunjung menemukan informasi utama dan menghubungi bisnis melalui jalur yang jelas. (Tidak ada klaim peningkatan penjualan/traffic karena ini adalah Concept Project.)',
      en: 'Intended outcome: make core info easy to find and clarify how visitors contact the business. (No revenue or traffic claims are made because this is a Concept Project.)',
    },
  },
  {
    id: 'laras-beauty',
    category: 'smm',
    statusType: 'concept',
    skuRef: 'SMM-GRW',
    consultServiceValue: 'Social Media Management',
    previewTheme: 'obsidian',
    demoLabel: { id: 'Concept Project', en: 'Concept Project' },
    title: {
      id: 'Laras Beauty — A Consistent Digital Brand Experience',
      en: 'Laras Beauty — A Consistent Digital Brand Experience',
    },
    clientType: { id: 'Beauty & Personal Care', en: 'Beauty & Personal Care' },
    servicesLabel: {
      id: 'Social Media Design, Content Strategy, Landing Page',
      en: 'Social Media Design, Content Strategy, Landing Page',
    },
    summary: {
      id: 'Konsep pengembangan identitas konten dan landing page untuk brand perawatan diri dengan fokus pada konsistensi visual dan penyajian informasi produk.',
      en: 'Content identity and landing page concept for a personal care brand focused on visual consistency and clear product presentation.',
    },
    clientContext: {
      id: 'Skenario fiktif (Concept Project) untuk brand perawatan diri lokal. Disusun untuk menunjukkan pendekatan strategi pilar konten dan sistem desain visual.',
      en: 'Fictional scenario (Concept Project) for a local personal care brand demonstrating pillar-based content planning and visual design systems.',
    },
    challenge: {
      id: 'Dalam skenario konsep, brand memiliki rangkaian produk yang perlu dijelaskan secara lebih terstruktur agar komunikasi visual tetap konsisten.',
      en: 'In this concept scenario, the brand needs clearer product explanations and a cohesive visual communication system across channels.',
    },
    goals: {
      id: [
        'Memisahkan pilar konten edukasi, pengenalan produk, cerita brand, dan promosi.',
        'Menjaga konsistensi tipografi dan palet warna di feed maupun landing page.',
        'Mengarahkan audiens ke kanal konsultasi atau pemesanan yang jelas.',
      ],
      en: [
        'Separate education, product knowledge, brand story, and promo pillars.',
        'Maintain consistent typography and palette across social feeds and landing page.',
        'Guide audiences cleanly to consultation or ordering channels.',
      ],
    },
    strategy: {
      id: 'Menyusun pilar konten bulanan yang seimbang antara edukasi dan promosi, lalu menyelaraskannya dengan struktur landing page produk yang mudah dibaca.',
      en: 'Structure balanced monthly content pillars between education and promotion, aligned with a readable product-focused landing page.',
    },
    visualDirection: {
      id: [
        'Palet soft neutral yang bersih.',
        'Gaya fotografi produk editorial.',
        'Tipografi elegan dan nyaman dibaca.',
        'Konten edukasi & landing page dengan CTA konsultasi.',
      ],
      en: [
        'Clean soft neutral color palette.',
        'Editorial product photography direction.',
        'Readable, refined typography.',
        'Educational posts & consultation-led landing page.',
      ],
    },
    solution: {
      id: 'Arahan visual media sosial, contoh kalender konten, sistem desain feed, dan landing page produk dengan jalur menuju kanal pemesanan.',
      en: 'Social media visual direction, sample content calendar, feed design system, and a product-focused landing page.',
    },
    deliverables: {
      id: [
        'Social media visual direction',
        'Sample content calendar',
        'Feed design system',
        'Product-focused landing page',
        'CTA menuju kanal pemesanan',
      ],
      en: [
        'Social media visual direction',
        'Sample content calendar',
        'Feed design system',
        'Product-focused landing page',
        'Order/consultation CTA pathway',
      ],
    },
    metricsNote: {
      id: 'Intended outcome: membuat informasi produk lebih mudah dipahami dan menjaga konsistensi komunikasi visual. (Concept Project — tanpa angka statistik fiktif.)',
      en: 'Intended outcome: improve product clarity and maintain visual consistency. (Concept Project — no fabricated statistics.)',
    },
  },
  {
    id: 'surya-hampers',
    category: 'web',
    statusType: 'concept',
    skuRef: 'WEB-KAT',
    consultServiceValue: 'Website Development',
    previewTheme: 'slate',
    demoLabel: { id: 'Concept Project', en: 'Concept Project' },
    title: {
      id: 'Surya Hampers — Making Product Discovery Simpler',
      en: 'Surya Hampers — Making Product Discovery Simpler',
    },
    clientType: { id: 'Gift & Hampers', en: 'Gift & Hampers' },
    servicesLabel: {
      id: 'Catalog Website, UI/UX Design',
      en: 'Catalog Website, UI/UX Design',
    },
    summary: {
      id: 'Konsep website katalog hampers untuk membantu pelanggan melihat pilihan produk, rincian isi paket, dan cara melakukan pemesanan.',
      en: 'Gift hamper catalog concept helping shoppers compare package options, contents, and ordering steps quickly.',
    },
    clientContext: {
      id: 'Skenario fiktif (Concept Project) untuk bisnis gift & hampers musiman. Bukan studi kasus klien nyata.',
      en: 'Fictional scenario (Concept Project) for a seasonal gift & hampers business. Not a real client case study.',
    },
    challenge: {
      id: 'Dalam skenario konsep, calon pembeli harus menanyakan pilihan harga dan isi paket satu per satu melalui chat.',
      en: 'In this concept scenario, shoppers have to ask about package prices and contents one by one over chat.',
    },
    goals: {
      id: [
        'Mengelompokkan paket berdasarkan kategori acara atau anggaran.',
        'Menampilkan detail isi setiap paket dengan jelas.',
        'Mempermudah transisi dari memilih paket ke mengirim pertanyaan di WhatsApp.',
      ],
      en: [
        'Group hampers clearly by occasion or budget category.',
        'Show package contents transparently on each card.',
        'Streamline moving from browsing to sending a WhatsApp inquiry.',
      ],
    },
    strategy: {
      id: 'Merancang katalog digital dengan navigasi kategori dan kartu produk yang mudah dipindai di perangkat mobile maupun desktop.',
      en: 'Design a digital catalog with clear category navigation and scannable package cards across mobile and desktop.',
    },
    visualDirection: {
      id: [
        'Tata letak bersih bernuansa festive.',
        'Fotografi produk sebagai fokus utama.',
        'Navigasi kategori produk yang jelas.',
        'Rincian isi paket & tombol inquiry WA.',
      ],
      en: [
        'Clean festive layout.',
        'Product photography as primary focus.',
        'Clear product category navigation.',
        'Package contents breakdown & WA inquiry CTA.',
      ],
    },
    solution: {
      id: 'Katalog responsif dengan navigasi kategori, kartu detail produk, informasi paket lengkap, dan tombol pertanyaan ke WhatsApp.',
      en: 'Responsive catalog featuring category navigation, product detail cards, package breakdowns, and WhatsApp inquiry CTAs.',
    },
    deliverables: {
      id: [
        'Product category navigation',
        'Product detail cards',
        'Package information layout',
        'Responsive catalog',
        'WhatsApp inquiry CTA',
      ],
      en: [
        'Product category navigation',
        'Product detail cards',
        'Package information layout',
        'Responsive catalog',
        'WhatsApp inquiry CTA',
      ],
    },
    metricsNote: {
      id: 'Intended outcome: mengurangi hambatan pencarian informasi paket dan memperjelas jalur konsultasi/pemesanan. (Concept Project — tanpa klaim angka konversi.)',
      en: 'Intended outcome: reduce friction when browsing package details and clarify inquiry steps. (Concept Project — no conversion metrics claimed.)',
    },
  },
  {
    id: 'arkavia-studio',
    category: 'bundling',
    statusType: 'self-initiated',
    skuRef: 'BND-SPARK',
    consultServiceValue: 'Bundling Website + Social Media',
    previewTheme: 'cream',
    demoLabel: { id: 'Self-Initiated Project', en: 'Self-Initiated Project' },
    title: {
      id: 'Arkavia — Designing Our Own Digital Service Experience',
      en: 'Arkavia — Designing Our Own Digital Service Experience',
    },
    clientType: { id: 'Digital Services', en: 'Digital Services' },
    servicesLabel: {
      id: 'Brand Website, Service Architecture, Conversion UX',
      en: 'Brand Website, Service Architecture, Conversion UX',
    },
    summary: {
      id: 'Pengembangan website Arkavia sebagai eksperimen internal untuk menyusun layanan, harga, konsultasi, alur checkout demo, dan pelacakan pesanan dalam satu pintu.',
      en: 'Internal Arkavia initiative organizing digital services, pricing clarity, consultation forms, demo checkout, and order tracking into one flow.',
    },
    clientContext: {
      id: 'Proyek inisiatif internal (Self-Initiated Project) Arkavia Digital Solution. Fitur pembayaran, notifikasi email, lead storage, dan tracking pada versi ini berjalan sebagai simulasi/prototipe.',
      en: 'Self-initiated internal initiative by Arkavia Digital Solution. Payment, email notifications, lead storage, and tracking run in demo/simulation mode on this build.',
    },
    challenge: {
      id: 'Calon pelanggan jasa digital sering perlu menghubungi penyedia layanan hanya untuk mengetahui pilihan paket, ruang lingkup, dan alur pemesanan.',
      en: 'Prospective digital service clients often have to message agencies just to learn package options, scope boundaries, and ordering steps.',
    },
    goals: {
      id: [
        'Menyajikan ruang lingkup layanan dan estimasi paket secara transparan.',
        'Memisahkan alur konsultasi kebutuhan dari alur checkout prototipe.',
        'Memberi label jujur antara fitur aktif dan fitur simulasi/demo.',
      ],
      en: [
        'Present service scope and draft package estimates transparently.',
        'Separate consultation discovery from the prototype checkout flow.',
        'Clearly distinguish live UI flows from simulated demo features.',
      ],
    },
    strategy: {
      id: 'Membangun arsitektur pengalaman satu pintu yang menggabungkan edukasi masalah, penjelasan layanan, harga transparan, form konsultasi, dan simulasi alur order.',
      en: 'Build a unified service experience combining problem framing, service clarity, transparent pricing, consultation intake, and a demo ordering flow.',
    },
    visualDirection: {
      id: [
        'Kontras editorial obsidian, vermilion, dan permukaan terang.',
        'Hierarki tipografi tegas dan mudah dipindai.',
        'Komponen modular untuk kartu paket, proses, dan studi kasus.',
      ],
      en: [
        'Editorial contrast across obsidian, vermilion, and light surfaces.',
        'Bold, scannable typographic hierarchy.',
        'Modular card patterns for pricing, workflow, and case studies.',
      ],
    },
    solution: {
      id: 'Arsitektur layanan dan paket, modal studi kasus, form konsultasi tervalidasi, serta prototipe checkout dan pelacakan pesanan lokal.',
      en: 'Service and pricing architecture, case study modals, validated consultation intake, and local prototype checkout and tracking flows.',
    },
    deliverables: {
      id: [
        'Service & pricing architecture',
        'Consultation intake modal (demo local)',
        'Inquiry & demo checkout flow',
        'Order tracking concept (/track)',
        'Terms, Privacy & Refund documentation',
      ],
      en: [
        'Service & pricing architecture',
        'Consultation intake modal (local demo)',
        'Inquiry & demo checkout flow',
        'Order tracking concept (/track)',
        'Terms, Privacy & Refund documentation',
      ],
    },
    metricsNote: {
      id: 'Intended outcome: menguji cara penyajian layanan dan alur pemesanan yang lebih jelas. Catatan: pembayaran gateway, email otomatis, dan pelacakan pesanan saat ini berstatus simulasi/demo.',
      en: 'Intended outcome: test clearer service presentation and ordering UX. Note: payment gateway, auto-emails, and order tracking are currently simulated demo features.',
    },
  },
];
