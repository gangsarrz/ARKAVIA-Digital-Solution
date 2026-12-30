export const ARKAVIA_CONFIG = {
  brandName: 'Arkavia Digital Solution',
  // TODO: Isi nomor WhatsApp resmi dalam format internasional tanpa '+' atau spasi (contoh: '6281234567890').
  // Selama kosong, tombol WhatsApp tidak membuka nomor palsu melainkan menampilkan pemberitahuan konfigurasi.
  whatsappNumber: '',
  whatsappPlaceholder: {
    id: '[Nomor WhatsApp Resmi — Belum Dikonfigurasi]',
    en: '[Official WhatsApp Number — Not Configured Yet]',
  },
  // TODO: Ganti dengan alamat email bisnis resmi Anda sebelum rilis produksi.
  contactEmail: '[email-bisnis@domain-anda.com]',
  operatingHours: {
    id: '[Jam Operasional Resmi — Contoh: Senin–Jumat, 09.00–17.00 WIB]',
    en: '[Official Operating Hours — e.g. Mon–Fri, 09:00–17:00 WIB]',
  },
  // Feature flags integrasi backend — jangan diubah ke true sebelum server, gateway, dan webhook aktif.
  isLivePaymentsEnabled: false,
  isLiveNotificationsEnabled: false,
  isLiveBackendEnabled: false,
} as const;

export function isWhatsAppConfigured(): boolean {
  return /^\d{9,15}$/.test(ARKAVIA_CONFIG.whatsappNumber.replace(/\D/g, ''));
}
