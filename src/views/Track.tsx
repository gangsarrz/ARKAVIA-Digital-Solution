'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Link2,
  MessageCircle,
  Search,
} from 'lucide-react';
import { Button, Input, Label, StatusBadge } from '../components/ui/Primitives';
import { useApp } from '../components/layout/AppContext';
import { useLocale } from '../components/layout/LocaleProvider';
import type { Order } from '../types';
import {
  buildTrackingUrl,
  buildWhatsAppUrl,
  formatCurrency,
  verifyOrderLookup,
} from '../utils/logic';
import { getOrderByCode } from '@/actions/order.actions';

const WEB_BUNDLING_STEPS = {
  id: [
    'Order & DP',
    'Brief Lengkap',
    'Produksi',
    'Review & Revisi',
    'Pelunasan',
    'Go-Live',
  ],
  en: [
    'Order & DP',
    'Brief Approved',
    'Production',
    'Review & Revisions',
    'Settlement',
    'Go-Live',
  ],
};

const SMM_STEPS = {
  id: [
    'Pembayaran',
    'Kalender Konten',
    'Produksi Desain/Video',
    'Approval',
    'Publish',
    'Laporan',
  ],
  en: [
    'Payment',
    'Content Calendar',
    'Design/Video Build',
    'Approval',
    'Publish',
    'Monthly Report',
  ],
};

export default function TrackPage() {
  const { locale, t } = useLocale();
  const { route, orders, settleOrderBalance, showToast } = useApp();

  const [orderCode, setOrderCode] = useState(route.query.order || '');
  const [verification, setVerification] = useState('');
  const [activeOrderCode, setActiveOrderCode] = useState<string | null>(null);
  const [remoteOrder, setRemoteOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);

  // Always read live order state from context so settlement updates instantly
  const matchedOrder: Order | null = activeOrderCode
    ? orders.find((o) => o.orderCode === activeOrderCode) || remoteOrder
    : null;

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = verifyOrderLookup(orders, orderCode, verification);
    if (found) {
      setErrorMsg(null);
      setRemoteOrder(null);
      setActiveOrderCode(found.orderCode);
      return;
    }

    setSearching(true);
    try {
      const dbRes = await getOrderByCode(orderCode.trim());
      if (!dbRes.ok) {
        setActiveOrderCode(null);
        setRemoteOrder(null);
        setErrorMsg(t.track.notFound);
        return;
      }

      const { order, items } = dbRes.data;
      const needle = verification.trim().toLowerCase();
      const emailMatch = order.customerEmail.toLowerCase() === needle;
      const phoneDigits = order.customerPhone.replace(/\D/g, '');
      const needleDigits = needle.replace(/\D/g, '');
      const phoneMatch =
        needleDigits.length >= 4 && phoneDigits.endsWith(needleDigits);

      if (!emailMatch && !phoneMatch) {
        setActiveOrderCode(null);
        setRemoteOrder(null);
        setErrorMsg(t.track.notFound);
        return;
      }

      const statusMap: Record<string, Order['paymentStatus']> = {
        paid: 'PAID',
        in_progress: 'PAID',
        revision: 'PAID',
        completed: 'PAID',
        pending_payment: 'PENDING',
        expired: 'FAILED',
        cancelled: 'FAILED',
      };

      const mapped: Order = {
        orderCode: order.orderCode,
        createdAt: order.createdAt.toISOString(),
        locale,
        paymentScheme: 'full',
        paymentStatus: statusMap[order.status] ?? 'PENDING',
        paymentMethod: 'QRIS',
        items: items.map((it) => ({
          sku: it.sku,
          name: { id: it.title, en: it.title },
          category: it.sku.startsWith('SMM-')
            ? 'smm'
            : it.sku.startsWith('BND-')
            ? 'bundling'
            : it.sku.startsWith('ADD-')
            ? 'addon'
            : 'web',
          unitPrice: it.unitPrice,
          quantity: it.quantity,
          smmPeriod: 1,
          lineTotal: it.totalPrice,
        })),
        subtotal: order.subtotalAmount,
        discountAmount: order.discountAmount,
        totalAmount: order.totalAmount,
        amountPaid: order.status === 'paid' ? order.totalAmount : 0,
        remainingBalance: order.status === 'paid' ? 0 : order.totalAmount,
        brief: {
          fullName: order.customerName,
          brandName: order.companyName || order.customerName,
          whatsapp: order.customerPhone,
          email: order.customerEmail,
        },
        trackFlowType: 'web_bundling',
        currentStep: order.status === 'paid' ? 2 : 1,
        logs: [
          {
            id: `db-log-${order.id}`,
            timestamp: new Date(order.createdAt).toLocaleString('id-ID'),
            stepNumber: 1,
            title: {
              id: 'Pesanan Tercatat di Database',
              en: 'Order Recorded in Database',
            },
            description: {
              id: `Status saat ini: ${order.status}`,
              en: `Current status: ${order.status}`,
            },
          },
        ],
      };

      setErrorMsg(null);
      setRemoteOrder(mapped);
      setActiveOrderCode(mapped.orderCode);
    } finally {
      setSearching(false);
    }
  };

  const quickFillDemo = (code: string, verify: string) => {
    setOrderCode(code);
    setVerification(verify);
    const found = verifyOrderLookup(orders, code, verify);
    if (found) {
      setErrorMsg(null);
      setActiveOrderCode(found.orderCode);
    }
  };

  const handleSettle = () => {
    if (!matchedOrder) return;
    settleOrderBalance(matchedOrder.orderCode);
    showToast(t.track.settleSuccess);
  };

  const steps = matchedOrder
    ? matchedOrder.trackFlowType === 'smm'
      ? SMM_STEPS[locale]
      : WEB_BUNDLING_STEPS[locale]
    : [];

  return (
    <section className="max-w-[1000px] mx-auto px-4 md:px-6 lg:px-8 py-14 lg:py-20">
      <div className="mb-10 max-w-2xl">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--primary)] mb-2.5">
          {t.track.eyebrow}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase leading-[1.06]">
          {t.track.headline}
        </h1>
        <p className="text-sm md:text-[15px] text-[var(--muted-foreground)] mt-3 leading-relaxed">
          {t.track.subtitle}
        </p>
      </div>

      {/* Verification Search Card */}
      <form
        onSubmit={handleLookup}
        className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 md:p-8 space-y-5 mb-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <Label htmlFor="trackCode">{t.track.orderCodeLabel}</Label>
            <Input
              id="trackCode"
              value={orderCode}
              onChange={(e) => setOrderCode(e.target.value)}
              placeholder="ARK-20261228-0042"
              className="font-mono-code"
            />
          </div>
          <div className="md:col-span-5">
            <Label htmlFor="trackVerify">{t.track.verifyLabel}</Label>
            <Input
              id="trackVerify"
              value={verification}
              onChange={(e) => setVerification(e.target.value)}
              placeholder="demo@kopisenja.id / 1234"
            />
          </div>
          <div className="md:col-span-2">
            <Button type="submit" variant="primary" className="w-full h-11" disabled={searching}>
              <Search className="w-4 h-4" />
              <span>{searching ? '...' : t.track.submitBtn}</span>
            </Button>
          </div>
        </div>

        {errorMsg && (
          <p className="text-xs font-semibold text-[var(--status-danger)]">{errorMsg}</p>
        )}

        {/* Pre-seeded Demo Quick Buttons */}
        <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--muted-foreground)] font-medium">
            {t.track.demoHintTitle}
          </span>
          <button
            type="button"
            onClick={() => quickFillDemo('ARK-20261228-0042', 'demo@kopisenja.id')}
            className="px-3 py-1.5 rounded-full bg-[var(--muted)] hover:bg-[var(--border)] font-mono-code text-[11px] font-semibold cursor-pointer transition-colors"
          >
            ARK-20261228-0042 (DP 50%)
          </button>
          <button
            type="button"
            onClick={() => quickFillDemo('ARK-20261228-0039', '5678')}
            className="px-3 py-1.5 rounded-full bg-[var(--muted)] hover:bg-[var(--border)] font-mono-code text-[11px] font-semibold cursor-pointer transition-colors"
          >
            ARK-20261228-0039 (SMM PAID)
          </button>
        </div>
      </form>

      {/* Matched Order Result */}
      {matchedOrder && (
        <div className="space-y-6">
          {/* Header Summary */}
          <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--border)]">
              <div>
                <p className="font-mono-code text-xs text-[var(--muted-foreground)]">
                  {matchedOrder.orderCode}
                </p>
                <h2 className="font-display text-xl md:text-2xl font-bold mt-0.5">
                  {matchedOrder.brief.brandName}
                </h2>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">
                  {matchedOrder.items.map((i) => i.name[locale]).join(' + ')} ·{' '}
                  {matchedOrder.brief.fullName}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge
                  tone={
                    matchedOrder.paymentStatus === 'PAID'
                      ? 'success'
                      : matchedOrder.paymentStatus === 'DP_PAID'
                      ? 'warning'
                      : matchedOrder.paymentStatus === 'PENDING'
                      ? 'neutral'
                      : 'danger'
                  }
                >
                  {matchedOrder.paymentStatus}
                </StatusBadge>
              </div>
            </div>

            {/* Balance Settlement CTA if DP_PAID */}
            {matchedOrder.paymentStatus === 'DP_PAID' && matchedOrder.remainingBalance > 0 && (
              <div className="rounded-2xl p-5 bg-[var(--primary)]/10 border border-[var(--primary)]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                    {t.status.remainingLabel}
                  </p>
                  <p className="font-display text-2xl font-bold tabular-nums mt-0.5">
                    {formatCurrency(matchedOrder.remainingBalance, locale)}
                  </p>
                </div>
                <Button variant="primary" size="lg" onClick={handleSettle}>
                  {t.track.settleBtn}
                </Button>
              </div>
            )}

            {/* 6-Step Progress Stepper */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-4">
                {t.track.progressTitle} ({matchedOrder.currentStep}/6)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {steps.map((stepLabel, idx) => {
                  const num = idx + 1;
                  const done = num < matchedOrder.currentStep;
                  const current = num === matchedOrder.currentStep;
                  return (
                    <div
                      key={stepLabel}
                      className={`rounded-2xl p-3 border text-center transition-colors ${
                        current
                          ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                          : done
                          ? 'bg-[var(--status-success-bg)] border-transparent text-[var(--status-success)]'
                          : 'bg-[var(--muted)]/60 border-[var(--border)] text-[var(--muted-foreground)]'
                      }`}
                    >
                      <div className="flex items-center justify-center mb-1">
                        {done ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <span className="font-mono-code text-xs font-bold">0{num}</span>
                        )}
                      </div>
                      <p className="text-[11px] font-bold leading-tight">{stepLabel}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Staging / Deliverable Link */}
            {matchedOrder.stagingUrl && (
              <div className="rounded-2xl p-4 bg-[var(--muted)]/60 border border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--muted-foreground)]">
                    {t.track.stagingTitle}
                  </p>
                  <p className="font-mono-code text-xs font-semibold mt-0.5 break-all">
                    {matchedOrder.stagingUrl}
                  </p>
                </div>
                <a
                  href={matchedOrder.stagingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--primary)] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>Preview</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {/* Timeline Logs */}
            <div className="pt-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)] mb-4">
                {t.track.timelineTitle}
              </p>
              <div className="space-y-4">
                {[...matchedOrder.logs].reverse().map((log) => (
                  <div
                    key={log.id}
                    className="rounded-2xl p-4 bg-[var(--muted)]/40 border border-[var(--border)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <p className="text-sm font-bold">{log.title[locale]}</p>
                      <span className="font-mono-code text-[11px] text-[var(--muted-foreground)]">
                        {log.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">
                      {log.description[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setActiveOrderCode(null);
                    setOrderCode('');
                    setVerification('');
                  }}
                >
                  {t.track.resetBtn}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={async () => {
                    const url = buildTrackingUrl(matchedOrder.orderCode);
                    try {
                      await navigator.clipboard.writeText(url);
                      showToast(
                        locale === 'id'
                          ? 'Tautan pelacakan aman disalin!'
                          : 'Secure tracking link copied!'
                      );
                    } catch {
                      showToast(url);
                    }
                  }}
                >
                  <Link2 className="w-3.5 h-3.5" />
                  <span>{locale === 'id' ? 'Salin Link Tracking' : 'Copy Tracking Link'}</span>
                </Button>
              </div>
              {(() => {
                const trackWaUrl = buildWhatsAppUrl(
                  locale === 'id'
                    ? `Halo Arkavia, saya ingin menanyakan progres pesanan ${matchedOrder.orderCode} (${matchedOrder.brief.brandName}).`
                    : `Hi Arkavia, I would like an update on order ${matchedOrder.orderCode} (${matchedOrder.brief.brandName}).`
                );
                return trackWaUrl ? (
                  <a
                    href={trackWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:opacity-90 text-xs font-bold transition-opacity"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.track.askWaBtn}</span>
                  </a>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() =>
                      showToast(
                        locale === 'id'
                          ? 'Nomor WhatsApp resmi belum dikonfigurasi (lihat src/config/site.ts).'
                          : 'Official WhatsApp number is not configured yet (see src/config/site.ts).'
                      )
                    }
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.track.askWaBtn} (Placeholder)</span>
                  </Button>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
