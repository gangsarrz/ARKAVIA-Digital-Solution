# DESIGN.md — Arkavia Digital Solution Design System (v3.0)

Gaya visual: **High-Contrast Editorial SaaS** (diadaptasi dari referensi *Finguard*). Memadukan kanvas gelap obsidian, permukaan terang bersih, aksen tunggal **Blazing Vermilion**, tipografi monumental, **Bilingual (`ID`/`EN`)**, dan **Dark Mode adaptif penuh** (font, permukaan, dan warna chart otomatis menyesuaikan).

**Target Stack:** Laravel + **Inertia.js (React + TypeScript)** + **Tailwind CSS** + **shadcn/ui** + **Recharts** + **GSAP (`@gsap/react` + `ScrollTrigger`)**

---

## 1. Filosofi Warna & CSS Variables (Single Source of Truth)

Semua komponen UI **dan** komponen chart (`shadcn/ui ChartContainer` / Recharts) **wajib** membaca CSS variables di bawah—**dilarang menggunakan kode hex hardcoded** pada SVG/chart agar Dark Mode berjalan otomatis.

```css
/* resources/css/app.css */
:root {
  /* Base Neutrals — Light Mode */
  --background: #F4F4F6;          /* Canvas utama section terang */
  --surface-band: #070707;        /* Band gelap kontras tinggi (Hero, Partner) */
  --card: #FFFFFF;                /* Kartu paket, modal, Cart Drawer, Checkout */
  --foreground: #0B0B0C;          /* Teks utama & headline */
  --muted: #EBEBEF;               /* Baris non-aktif, pill netral, tab container */
  --muted-foreground: #52525B;    /* Paragraf pendukung & deskripsi */
  --border: #E4E4E7;              /* Hairline border 1px */

  /* Brand Colors */
  --primary: #F24810;             /* Blazing Vermilion — CTA, sparkle, footer */
  --primary-hover: #D43B08;
  --primary-foreground: #FFFFFF;
  --secondary: #0B0B0C;           /* Obsidian Black — tombol/baris aktif */
  --secondary-foreground: #FFFFFF;

  /* Semantic Status (Hanya untuk /payment/status & /track) */
  --status-success: #15803D;
  --status-success-bg: #DCFCE7;
  --status-warning: #B45309;
  --status-warning-bg: #FEF3C7;
  --status-danger: #DC2626;
  --status-danger-bg: #FEE2E2;

  /* Chart Tokens — Light Mode */
  --chart-1: #F24810;             /* Success / Paid / Selesai */
  --chart-2: #0D0D0F;             /* Pending / DP 50% / Proses */
  --chart-3: #D4D4D8;             /* Dibatalkan / Sisa */
  --chart-4: #FB923C;             /* Series SMM */
  --chart-5: #52525B;             /* Series Web */
  --chart-grid: #E4E4E7;
  --chart-axis: #52525B;
  --chart-tooltip-bg: #0B0B0C;
  --chart-tooltip-fg: #F4F4F6;
  --chart-tooltip-border: #27272D;
}

.dark {
  /* Base Neutrals — Dark Mode */
  --background: #070709;          /* Canvas utama gelap */
  --surface-band: #0F0F13;        /* Band alternatif agar ritme tetap terasa */
  --card: #141418;                /* Permukaan kartu terangkat */
  --foreground: #F4F4F6;          /* Off-white (mencegah halation/silau) */
  --muted: #1E1E24;
  --muted-foreground: #A1A1AA;
  --border: #27272D;

  /* Brand Colors — Dark Mode */
  --primary: #FF5A24;             /* Vermilion lebih cerah agar kontras di gelap */
  --primary-hover: #E64812;
  --primary-foreground: #0B0B0C;
  --secondary: #1C1C21;
  --secondary-foreground: #F4F4F6;

  /* Semantic Status — Dark Mode */
  --status-success: #4ADE80;
  --status-success-bg: #052E16;
  --status-warning: #FBBF24;
  --status-warning-bg: #451A03;
  --status-danger: #F87171;
  --status-danger-bg: #450A0A;

  /* Chart Tokens — Dark Mode (otomatis adaptif, tidak ada bar yang tenggelam) */
  --chart-1: #FF5A24;             /* Success / Paid / Selesai */
  --chart-2: #F4F4F6;             /* Pending / DP 50% (Crisp Off-White!) */
  --chart-3: #3F3F46;             /* Dibatalkan / Sisa */
  --chart-4: #FDBA74;             /* Series SMM */
  --chart-5: #A1A1AA;             /* Series Web */
  --chart-grid: #27272D;
  --chart-axis: #A1A1AA;
  --chart-tooltip-bg: #F4F4F6;
  --chart-tooltip-fg: #0B0B0C;
  --chart-tooltip-border: #E4E4E7;
}
```

---

## 2. Tipografi & Penyesuaian Optik Dark Mode

* **Display & Metric Font:** **`Unbounded`** (Google Fonts `600`, `700`, `800`) untuk H1, H2, angka metrik besar (`Rp299rb+`, `4`, `100%`), dan giant footer wordmark `arkavia`. *(Opsi alternatif bila kata Bahasa Indonesia terasa terlalu lebar di layar HP: `Archivo` / `Space Grotesk` `700`.)*
* **Body, UI & Table Font:** **`Plus Jakarta Sans`** (`400`, `500`, `600`, `700`) — wajib `tabular-nums` pada seluruh nominal harga & metrik.
* **Monospace:** **`JetBrains Mono`** (`500`) untuk Nomor Pesanan (`ARK-YYYYMMDD-XXXX`) dan SKU.

| Elemen | Font | Ukuran | Weight (Light → Dark) | Tracking & Leading |
| :--- | :--- | :--- | :--- | :--- |
| **H1 Hero (Uppercase)** | `Unbounded` | `clamp(2rem, 5vw, 4.25rem)` | `800` → `700` | `-0.03em`, `leading-[0.98]` |
| **H2 Section (Uppercase)** | `Unbounded` | `clamp(1.5rem, 3.2vw, 2.5rem)` | `700` → `700` | `-0.025em`, `leading-[1.08]` |
| **Angka Metrik & Harga** | `Unbounded` | `clamp(1.75rem, 3.5vw, 3rem)` | `700` → `700` | `-0.03em`, `leading-none` |
| **Eyebrow / Kicker** | `Plus Jakarta Sans` | `11px–12px` (`uppercase`) | `600` → `600` | `+0.08em`, `leading-[1.2]` |
| **Body & Deskripsi** | `Plus Jakarta Sans` | `14px–16px` | `400` → `400` | `0`, `leading-[1.6]` |
| **Quote Testimoni** | `Plus Jakarta Sans` | `clamp(1.25rem, 2.6vw, 2.125rem)` | `600` → `500` | `-0.02em`, `leading-[1.3]` |
| **Button Pill CTA** | `Plus Jakarta Sans` | `13px–14px` | `600` → `600` | `+0.02em`, `leading-none` |

**Aturan Dark Mode Font:**
* Terapkan `antialiased` (`-webkit-font-smoothing: antialiased`) di `.dark`.
* Turunkan bobot visual H1 (`800` → `700`) dan Quote (`600` → `500`) di `.dark` agar huruf tetap tajam tanpa efek *bleeding/glow*.
* Anti-FOUC: letakkan script inline di `<head>` (`app.blade.php`) untuk membaca `localStorage('arkavia-theme')` / `prefers-color-scheme` dan menempelkan class `.dark` sebelum React di-render.

---

## 3. Layout, Radius, Rhythm & Signature Components

* **Container:** `max-width: 1200px`, padding `px-4 md:px-6 lg:px-8`.
* **Spacing antar section:** `py-20 lg:py-28`.
* **Border Radius:**
  * Kartu Metrik, Bento, Pricing & 2×2 Partner Tiles: `rounded-3xl` (`24px`)
  * Modal, Cart Drawer, Comparison Table wrapper: `rounded-2xl` (`16px`)
  * Tombol CTA & Badge pill: `rounded-full` (`9999px`)
* **Signature Pattern `↗` Pill Button:** Tombol pill teks (`#F24810`) didampingi lingkaran ikon terpisah (`w-10 h-10 rounded-full`) berisi panah `↗` (`lucide-react` `ArrowUpRight`). Saat hover, panah bergeser `translate(2px, -2px)`.
* **Alternating Banding Rhythm (Homepage):**
  1. **Dark Band (`#070707`)** — Hero + 3 kartu miring + twin sparkles Vermilion + 3-step roadmap.
  2. **Adaptive Band (`--background`)** — 3 kartu metrik kontras (`Vermilion` / `Obsidian` / `Card`), Interactive Rows `01–04` + Stacked Order Chart, Katalog Paket (Tab Switcher), Comparison Chart, Split Banner "Mau Custom? Bisa!" (S&K DP 50%), Cara Kerja (4 Tab).
  3. **Dark Band (`#070707`)** — 2×2 Vermilion Partner Tiles + Grid Portofolio/Konsep Demo.
  4. **Adaptive Band (`--background`)** — Testimoni Editorial (tanda kutip besar `”` Vermilion) + FAQ Accordion.
  5. **Full-Bleed Vermilion Footer (`#F24810`)** — Pre-Footer *"Bingung Pilih Mana?"* (4 menu topik WA) + Giant 3D Wordmark `arkavia` + 4 kolom navigasi & copyright.

---

## 4. Pedoman GSAP + Inertia.js

* Wajib bungkus animasi dengan **`useGSAP({ scope: ref })`** dari `@gsap/react` agar *instance* terbersih otomatis saat navigasi SPA Inertia.
* Registrasi SSR-safe: `if (typeof window !== 'undefined') gsap.registerPlugin(ScrollTrigger);`
* Refresh trigger setelah pindah rute Inertia: `router.on('finish', () => requestAnimationFrame(() => ScrollTrigger.refresh()));`
* Hormati `prefers-reduced-motion` lewat `gsap.matchMedia()`.
* **Animasi Utama:**
  * Hero headline: `y: 48 -> 0, opacity: 0 -> 1` (`power4.out`, `0.8s`).
  * 3 Hero angled cards: parallax `scrub: 1` saat di-scroll.
  * 3 Kartu metrik: *count-up* `tabular-nums` (`once: true`).
  * Interactive rows `01–04`: smooth floating preview card + warna chart adaptif.
  * Giant footer wordmark `arkavia`: parallax vertikal naik (`scrub: 1`).

---

## 5. Panduan Alur Kerja: Google AI Studio → Slicing di Antigravity

Agar hasil dari **Google AI Studio** mulus saat di-slicing di **Antigravity** menjadi proyek **Laravel + Inertia.js + shadcn/ui + GSAP**:

### Tahap 1 — Di Google AI Studio (Eksplorasi & Prototipe UI)
* Fokuskan AI Studio untuk membuat **UI visual lengkap** (single-file HTML/React preview) memakai palet warna `#F24810`, `#0B0B0C`, `#F4F4F6`, font `Unbounded` + `Plus Jakarta Sans`, toggle **Light/Dark Mode**, dan toggle **`ID`/`EN`**.
* **Jangan** minta AI Studio menulis logika backend Payment Gateway, email, atau database—cukup gunakan *mock data* yang sudah sesuai harga PRD (`Spark Rp379rb`, `Boost Rp989rb`, `Commerce Rp2,29jt`, `Signature Rp4,39jt`, Custom WA, dll.).
* Minta AI Studio menandai batas section dengan komentar jelas (mis. `{/* SECTION: HERO */}`, `{/* SECTION: PRICING */}`).

### Tahap 2 — Di Antigravity (Slicing & Integrasi Fullstack)
1. Masukkan file **`PRD.md`**, **`DESIGN.md`**, dan **kode hasil Google AI Studio** ke dalam workspace Antigravity.
2. Pecah kode monolitik AI Studio menjadi struktur **Inertia.js** yang rapi:
   * `resources/css/app.css` → tempel CSS variables Light/Dark + Chart dari Bagian 1.
   * `resources/js/Components/` → ekstrak `Navbar.tsx`, `CartDrawer.tsx`, `FooterVermilion.tsx`, `OrderRatioChart.tsx`, `ThemeToggle.tsx`, `LangToggle.tsx`.
   * `resources/js/Pages/` → `Home.tsx`, `Checkout.tsx`, `PaymentStatus.tsx`, `Track.tsx`, `Legal/Terms.tsx`, `Legal/Privacy.tsx`.
   * `lang/id/*.json` & `lang/en/*.json` → pindahkan seluruh teks UI ke kamus bilingual.
3. Ganti komponen UI mentah dari AI Studio (modal, tab, accordion, drawer, chart) dengan komponen resmi **`shadcn/ui`** dan bungkus animasi dengan **`useGSAP`**.
4. Sambungkan backend Laravel: validasi harga SKU di server, **Payment Gateway (Midtrans/Xendit/Duitku) + Webhook**, **Email Otomatis (`id`/`en`)**, dan halaman **`/track`**.