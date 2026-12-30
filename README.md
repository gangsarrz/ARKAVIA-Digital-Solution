# Arkavia Digital Solution

Platform digital agency profesional yang menyediakan layanan pembuatan website, Social Media Management (SMM), dan konsultasi bisnis digital dengan integrasi pembayaran otomatis (Midtrans), penyimpanan cloud (Supabase Storage), serta autentikasi aman (Better Auth).

---

## 🛠️ Tech Stack
* **Framework**: Next.js 15 (App Router, Server Actions)
* **Language**: TypeScript
* **Styling**: Tailwind CSS v4, Motion / GSAP
* **Database & ORM**: PostgreSQL (Supabase), Drizzle ORM
* **Authentication**: Better Auth (Email & Password, Role-based access)
* **Payment Gateway**: Midtrans Snap & Core API (QRIS, VA, E-Wallet)
* **Storage**: Supabase Storage

---

## 🔐 Environment Variables

Buat file `.env.local` di akar proyek berdasarkan contoh berikut:

```env
# Public Client Environment Variables
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="Arkavia Digital Solution"
NEXT_PUBLIC_WHATSAPP_NUMBER=6281234567890
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=SB-Mid-client-xxxxxx

# Server-Only Environment Variables
DATABASE_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres
DIRECT_URL=postgresql://postgres:password@db.your-project.supabase.co:5432/postgres
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
SUPABASE_STORAGE_BUCKET=arkavia-uploads
BETTER_AUTH_SECRET=your-better-auth-secret-key-min-32-chars
BETTER_AUTH_URL=http://localhost:3000
MIDTRANS_IS_PRODUCTION=false
MIDTRANS_SERVER_KEY=SB-Mid-server-xxxxxx
RESEND_API_KEY=re_xxxxxx
EMAIL_FROM="Arkavia <no-reply@domain-anda.com>"
```

---

## 📋 Kontrak API (API Contracts)

### 1. Health Check Endpoint
* **URL**: `GET /api/health`
* **Response (200 OK)**:
  ```json
  {
    "ok": true,
    "service": "arkavia-digital-solution",
    "database": "connected",
    "timestamp": "2026-03-30T10:00:00.000Z"
  }
  ```
* **Response (503 Service Unavailable)**: Database unavailable.

### 2. File Upload API
* **URL**: `POST /api/upload`
* **Content-Type**: `multipart/form-data`
* **Request Body**: `file` (File, max 5MB, format: PNG, JPG, WEBP, SVG, PDF)
* **Response (200 OK)**:
  ```json
  {
    "ok": true,
    "path": "briefs/2026-03/uuid-filename.png",
    "name": "logo.png",
    "size": 102400,
    "type": "image/png"
  }
  ```

### 3. Midtrans Webhook Notification
* **URL**: `POST /api/webhooks/midtrans`
* **Content-Type**: `application/json`
* **Request Body**: Midtrans Notification Payload (`order_id`, `status_code`, `gross_amount`, `signature_key`, `transaction_status`, `fraud_status`)
* **Response (200 OK)**:
  ```json
  {
    "ok": true,
    "status": "paid",
    "verifiedBy": "signature"
  }
  ```


### 4. Better Auth API
* **URL**: `ALL /api/auth/[...all]`
* **Endpoints**: `/api/auth/sign-in/email`, `/api/auth/sign-up/email`, `/api/auth/get-session`, dll.

### 5. Server Actions
* `createOrder(input)`: Membuat pesanan baru dan item pesanan di dalam database transaction.
* `getOrderByCode(orderCode)`: Melakukan pelacakan pesanan berdasarkan kode order unik.
* `initiateMidtransPayment(params)`: Membuat transaksi Midtrans Snap token.
* `submitConsultation(input)`: Menyimpan data permintaan konsultasi.

---

## 🗄️ Schema Database & ERD

```
[user] 1 ---- * [session]
[user] 1 ---- * [account]
[user] 0..1 -- * [orders]
[orders] 1 --- * [order_items]
[orders] 1 --- * [paymentLogs]
[consultations] (Standalone inquiry table)
```

### Tabel Utama:
1. **`user`**: Data pengguna (id, name, email, emailVerified, image, role [`client`, `admin`]).
2. **`session`**: Sesi autentikasi Better Auth.
3. **`account`**: Kredensial akun / password hashing.
4. **`verification`**: Token verifikasi email/password reset.
5. **`orders`**: Data pesanan utama (id, order_code, user_id, customer_name, customer_email, customer_phone, company_name, status, subtotal_amount, discount_amount, total_amount, currency, brief [jsonb], midtrans_token, midtrans_redirect_url, paid_at, timestamps).
6. **`order_items`**: Item pesanan dalam order (id, order_id, sku, title, unit_price, quantity, total_price).
7. **`consultations`**: Permintaan konsultasi klien (id, name, email, phone, business_name, service_interest, message, status, created_at).
8. **`payment_logs`**: Log audit transaksi pembayaran (id, order_id, provider, event_type, transaction_status, payload [jsonb], created_at).

---

## 📊 Flowchart Sistem

### 1. Checkout Flow
```
[User isi Keranjang] ──> [Buka Checkout] ──> [Isi Identitas & Brief] ──> [Validasi Client/Zod] ──> [Klik Bayar] ──> [Server: Buat Order & Snap Token] ──> [Muncul Popup Midtrans / Redirect]
```

### 2. Upload Flow
```
[Pilih File Logo/Dokumen] ──> [Validasi Size (<5MB) & Tipe] ──> [Kirim multipart/form-data ke /api/upload] ──> [Upload ke Supabase Storage] ──> [Simpan storagePath ke state brief] ──> [Tersimpan ke DB saat Order dibuat]
```

### 3. Payment Flow (Midtrans Snap)
```
[Inisiasi Pembayaran] ──> [Request ke Midtrans Snap API] ──> [Dapatkan Token & Redirect URL] ──> [Buka Snap UI / Bayar via QRIS/VA/E-Wallet] ──> [Callback onSuccess/onPending/onError] ──> [Alihkan ke /payment/status]
```

### 4. Webhook Flow
```
[Midtrans Kirim Notification POST] ──> [Terima di /api/webhooks/midtrans] ──> [Verifikasi Signature (SHA-512) / Fallback Core API] ──> [Simpan ke paymentLogs] ──> [Update status orders di DB] ──> [Return HTTP 200 OK]
```

### 5. Auth Flow
```
[User Login/Register] ──> [Kirim kredensial ke /api/auth/*] ──> [Better Auth verifikasi & adapter Drizzle] ──> [Set Session Cookie] ──> [Akses Client / Admin Dashboard (/admin)]
```

---

## 🚀 Prosedur Migration & Deployment

### 1. Migrasi Database (Drizzle ORM)
* **Generate Migration**: `npm run db:generate`
* **Push Schema ke DB (Dev)**: `npm run db:push`
* **Jalankan Migration (Prod)**: `npm run db:migrate`

### 2. Menjalankan Server secara Lokal
* Install dependencies: `npm install`
* Jalankan dev server: `npm run dev`
* Akses aplikasi di `http://localhost:3000`.

### 3. Prosedur Deployment
1. Hubungkan repository GitHub ke platform hosting (Vercel).
2. Konifikasikan **Environment Variables** di dashboard hosting.
3. Jalankan build: `npm run build`.
4. Pastikan migrasi database diterapkan ke PostgreSQL production.

