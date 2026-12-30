'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Copy,
  Link2,
  Mail,
  MessageCircle,
  XCircle,
} from 'lucide-react';
import { Button, Dialog, StatusBadge } from '../components/ui/Primitives';
import { useApp } from '../components/layout/AppContext';
import { useLocale } from '../components/layout/LocaleProvider';
import { ARKAVIA_CONFIG } from '../config/site';
import { buildTrackingUrl, buildWhatsAppUrl, formatCurrency } from '../utils/logic';

export default function PaymentStatusPage() {
  const { locale, t } = useLocale();
  const { route, orders, navigate, showToast } = useApp();
  const [notifModalOpen, setNotifModalOpen] = useState(false);

  const orderCode = route.query.order || '';
  const order = orders.find((o) => o.orderCode === orderCode) || orders[0];

  if (!order) {
    return (
      <section className="max-w-[720px] mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-bold mb-4">Order Not Found</h1>
        <Button onClick={() => navigate('/')}>{t.status.homeBtn}</Button>
      </section>
    );
  }

  const isSuccess = order.paymentStatus === 'PAID' || order.paymentStatus === 'DP_PAID';
  const isPending = order.paymentStatus === 'PENDING';
  const trackingUrl = buildTrackingUrl(order.orderCode);

  const handleCopy = async (text: string, toastMsg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(toastMsg);
    } catch {
      showToast(text);
    }
  };

  // Bedakan jelas template notifikasi: Pesanan Berhasil Dibuat vs Pembayaran Berhasil Dikonfirmasi
  const notifTypeLabel = isSuccess
    ? locale === 'id'
      ? 'Notifikasi Tahap 2: Pembayaran Berhasil Dikonfirmasi (Simulasi)'
      : 'Stage 2 Notification: Payment Confirmed (Simulation)'
    : locale === 'id'
    ? 'Notifikasi Tahap 1: Pesanan Berhasil Dibuat — Menunggu Pembayaran (Simulasi)'
    : 'Stage 1 Notification: Order Created — Awaiting Payment (Simulation)';

  const waMessage = isSuccess
    ? locale === 'id'
      ? `[Simulasi — Pembayaran Dikonfirmasi] Halo Arkavia, pembayaran untuk pesanan ${order.orderCode} (${order.brief.brandName}) sebesar ${formatCurrency(order.amountPaid, 'id')} telah dicatat (status: ${order.paymentStatus}). Tautan tracking: ${trackingUrl}`
      : `[Simulation — Payment Confirmed] Hi Arkavia, payment for order ${order.orderCode} (${order.brief.brandName}) of ${formatCurrency(order.amountPaid, 'en')} is recorded (status: ${order.paymentStatus}). Tracking link: ${trackingUrl}`
    : locale === 'id'
    ? `[Simulasi — Pesanan Berhasil Dibuat] Halo Arkavia, saya telah membuat pesanan ${order.orderCode} (${order.brief.brandName}) dan sedang menunggu instruksi pembayaran resmi. Tautan tracking: ${trackingUrl}`
    : `[Simulation — Order Created] Hi Arkavia, I created order ${order.orderCode} (${order.brief.brandName}) and am awaiting official payment instructions. Tracking link: ${trackingUrl}`;

  const waUrl = buildWhatsAppUrl(waMessage);

  return (
    <section className="max-w-[760px] mx-auto px-4 md:px-6 py-16 lg:py-24">
      <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-8 md:p-10 space-y-6">
        {/* Status Icon + Title */}
        <div className="text-center space-y-3">
          <div
            className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${
              isSuccess
                ? 'bg-[var(--status-success-bg)] text-[var(--status-success)]'
                : isPending
                ? 'bg-[var(--status-warning-bg)] text-[var(--status-warning)]'
                : 'bg-[var(--status-danger-bg)] text-[var(--status-danger)]'
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 className="w-8 h-8" />
            ) : isPending ? (
              <Clock className="w-8 h-8" />
            ) : (
              <XCircle className="w-8 h-8" />
            )}
          </div>

          <StatusBadge
            tone={isSuccess ? 'success' : isPending ? 'warning' : 'danger'}
          >
            {order.paymentStatus}
          </StatusBadge>

          <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase leading-tight">
            {order.paymentStatus === 'PAID'
              ? t.status.paidTitle
              : order.paymentStatus === 'DP_PAID'
              ? t.status.dpTitle
              : isPending
              ? locale === 'id'
                ? 'Pesanan Berhasil Dibuat (Menunggu Pembayaran)'
                : 'Order Created (Awaiting Payment)'
              : t.status.failedTitle}
          </h1>

          <p className="text-sm text-[var(--muted-foreground)] max-w-lg mx-auto leading-relaxed">
            {order.paymentStatus === 'PAID'
              ? t.status.paidDesc
              : order.paymentStatus === 'DP_PAID'
              ? t.status.dpDesc
              : isPending
              ? locale === 'id'
                ? 'Pesanan dicatat secara lokal sebagai simulasi. Pembayaran sungguhan, webhook gateway, dan email/WhatsApp otomatis belum aktif pada tahap ini.'
                : 'Order recorded locally as a simulation. Live payments, gateway webhooks, and automated email/WhatsApp are not active yet.'
              : t.status.failedDesc}
          </p>
        </div>

        {/* Order Details Box */}
        <div className="rounded-2xl bg-[var(--muted)]/60 border border-[var(--border)] p-5 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap pb-3 border-b border-[var(--border)]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                {t.status.orderCodeLabel}
              </p>
              <p className="font-mono-code text-lg font-bold mt-0.5">{order.orderCode}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => handleCopy(order.orderCode, t.status.copied)}>
                <Copy className="w-3.5 h-3.5" />
                <span>{t.status.copyBtn}</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() =>
                  handleCopy(
                    trackingUrl,
                    locale === 'id' ? 'Tautan pelacakan disalin!' : 'Tracking link copied!'
                  )
                }
              >
                <Link2 className="w-3.5 h-3.5" />
                <span>{locale === 'id' ? 'Salin Link Track' : 'Copy Track Link'}</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t.status.amountPaidLabel}</p>
              <p className="font-display font-bold tabular-nums mt-0.5">
                {formatCurrency(order.amountPaid, locale)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t.status.remainingLabel}</p>
              <p className="font-display font-bold tabular-nums mt-0.5">
                {formatCurrency(order.remainingBalance, locale)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--muted-foreground)]">{t.status.methodLabel}</p>
              <p className="font-bold mt-0.5">{order.paymentMethod.replace('_', ' ')}</p>
            </div>
          </div>

          {!isSuccess && (
            <div className="pt-2 flex items-start gap-2 text-xs text-[var(--status-warning)]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                {locale === 'id'
                  ? 'Mode Prototipe: transaksi sungguhan tidak dijalankan karena backend, payment gateway, dan webhook belum aktif.'
                  : 'Prototype Mode: real transactions are disabled until backend, payment gateway, and webhooks are live.'}
              </span>
            </div>
          )}
        </div>

        {/* Notification Preview & Actions */}
        <div className="space-y-3">
          {(isSuccess || isPending) && (
            <Button
              variant="outline"
              size="md"
              className="w-full"
              onClick={() => setNotifModalOpen(true)}
            >
              <Mail className="w-4 h-4 text-[var(--primary)]" />
              <span>
                {isSuccess
                  ? locale === 'id'
                    ? 'Pratinjau Notifikasi Email & WA: Pembayaran Dikonfirmasi'
                    : 'Preview Email & WA: Payment Confirmed'
                  : locale === 'id'
                  ? 'Pratinjau Notifikasi Email & WA: Pesanan Berhasil Dibuat'
                  : 'Preview Email & WA: Order Created'}
              </span>
            </Button>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Button
              variant="primary"
              size="lg"
              onClick={() =>
                navigate('/track', { order: order.orderCode })
              }
            >
              {t.status.trackBtn}
            </Button>
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:opacity-90 text-sm font-semibold transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.status.waBtn}</span>
              </a>
            ) : (
              <Button
                variant="secondary"
                size="lg"
                onClick={() =>
                  showToast(
                    locale === 'id'
                      ? 'Nomor WhatsApp resmi belum dikonfigurasi (lihat src/config/site.ts).'
                      : 'Official WhatsApp number is not configured yet (see src/config/site.ts).'
                  )
                }
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.status.waBtn} (Placeholder)</span>
              </Button>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigate('/')}
            className="w-full text-center text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] py-2 cursor-pointer"
          >
            {t.status.homeBtn}
          </button>
        </div>
      </div>

      {/* Distinct Email & WhatsApp Notification Preview Dialog */}
      <Dialog
        open={notifModalOpen}
        onClose={() => setNotifModalOpen(false)}
        title={t.status.emailModalTitle}
        maxWidth="max-w-lg"
      >
        <div className="space-y-4">
          <div className="rounded-xl bg-[var(--muted)]/70 border border-[var(--border)] px-3.5 py-2.5 text-xs font-semibold text-[var(--foreground)]">
            {notifTypeLabel}
          </div>

          {/* Email Concept Preview */}
          <div className="rounded-2xl border border-[var(--border)] overflow-hidden text-sm">
            <div className="bg-[#0B0B0C] text-white px-5 py-4 flex items-center justify-between">
              <span className="font-display font-bold lowercase text-base">arkavia</span>
              <span className="font-mono-code text-[11px] text-white/70">{order.orderCode}</span>
            </div>
            <div className="bg-[var(--card)] p-5 space-y-4">
              <div className="text-xs text-[var(--muted-foreground)] space-y-0.5 pb-3 border-b border-[var(--border)]">
                <p>
                  <strong>From:</strong> {ARKAVIA_CONFIG.contactEmail}
                </p>
                <p>
                  <strong>To:</strong> {order.brief.email}
                </p>
                <p>
                  <strong>Subject:</strong>{' '}
                  {isSuccess
                    ? locale === 'id'
                      ? `[Arkavia] Pembayaran Dikonfirmasi — ${order.orderCode} (${order.paymentStatus})`
                      : `[Arkavia] Payment Confirmed — ${order.orderCode} (${order.paymentStatus})`
                    : locale === 'id'
                    ? `[Arkavia] Pesanan Berhasil Dibuat — ${order.orderCode} (Menunggu Pembayaran)`
                    : `[Arkavia] Order Created — ${order.orderCode} (Awaiting Payment)`}
                </p>
              </div>

              <p className="leading-relaxed text-xs sm:text-sm">
                {isSuccess
                  ? locale === 'id'
                    ? `Halo ${order.brief.fullName}, ini adalah pratinjau email tahap 2: pembayaran Anda untuk ${order.brief.brandName} berhasil dikonfirmasi (mode simulasi). Tim akan memulai estimasi pengerjaan setelah seluruh materi dinyatakan lengkap.`
                    : `Hi ${order.brief.fullName}, stage 2 email preview: payment for ${order.brief.brandName} is confirmed (simulation mode). Timeline begins once all client assets are complete.`
                  : locale === 'id'
                  ? `Halo ${order.brief.fullName}, ini adalah pratinjau email tahap 1: pesanan Anda untuk ${order.brief.brandName} telah berhasil dibuat dan tercatat dengan status menunggu pembayaran. Belum ada pembayaran yang dikonfirmasi.`
                  : `Hi ${order.brief.fullName}, stage 1 email preview: your order for ${order.brief.brandName} has been created and is awaiting payment. No payment has been confirmed yet.`}
              </p>

              <div className="rounded-xl bg-[var(--muted)]/60 p-4 space-y-1.5 text-xs">
                {order.items.map((item) => (
                  <div key={item.sku} className="flex justify-between gap-2">
                    <span className="font-semibold">{item.name[locale]}</span>
                    <span className="tabular-nums">{formatCurrency(item.lineTotal, locale)}</span>
                  </div>
                ))}
                <div className="pt-2 mt-2 border-t border-[var(--border)] flex justify-between font-bold">
                  <span>{t.status.amountPaidLabel}</span>
                  <span className="tabular-nums text-[var(--primary)]">
                    {formatCurrency(order.amountPaid, locale)}
                  </span>
                </div>
                {order.remainingBalance > 0 && (
                  <div className="flex justify-between text-[var(--muted-foreground)]">
                    <span>{t.status.remainingLabel}</span>
                    <span className="tabular-nums">
                      {formatCurrency(order.remainingBalance, locale)}
                    </span>
                  </div>
                )}
              </div>

              <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                {locale === 'id'
                  ? `Pantau progres secara aman menggunakan kode ${order.orderCode} + email/4 digit WA di tautan: ${trackingUrl}`
                  : `Track progress securely with code ${order.orderCode} + email/last 4 WA digits at: ${trackingUrl}`}
              </p>
            </div>
          </div>

          {/* WhatsApp Message Concept Preview */}
          <div className="rounded-2xl bg-[var(--muted)]/50 border border-[var(--border)] p-4 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--primary)] flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>
                {locale === 'id'
                  ? 'Pratinjau Pesan WhatsApp (Belum Terkirim Otomatis)'
                  : 'WhatsApp Message Preview (Not Auto-Sent Yet)'}
              </span>
            </p>
            <p className="text-xs text-[var(--muted-foreground)] leading-relaxed break-words">
              {waMessage}
            </p>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
