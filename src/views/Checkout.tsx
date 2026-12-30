'use client';

import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  QrCode,
  ShieldCheck,
  Smartphone,
  Upload,
  Wallet,
} from 'lucide-react';
import { Button, Dialog, Input, Label, StatusBadge, Textarea } from '../components/ui/Primitives';
import { useApp } from '../components/layout/AppContext';
import { useLocale } from '../components/layout/LocaleProvider';
import { PRODUCTS, getProductBySku } from '../data/products';
import type { Order, OrderBrief, PaymentMethod, PaymentStatus } from '../types';
import {
  calculateCartTotals,
  formatCurrency,
  generateOrderCode,
  getProductUnitPrice,
  validateEmail,
  validateWhatsApp,
} from '../utils/logic';
import { createOrder } from '@/actions/order.actions';
import { initiateMidtransPayment } from '@/actions/payment.actions';

const COLOR_TONES = ['Obsidian', 'Vermilion', 'Minimal White', 'Warm Earth', 'Pastel', 'Corporate Blue'];
const PLATFORMS = ['Instagram', 'TikTok', 'Facebook', 'YouTube Shorts'];

export default function CheckoutPage() {
  const { locale, t } = useLocale();
  const { cart, clearCart, navigate, saveOrder, showToast } = useApp();

  const [paymentScheme, setPaymentScheme] = useState<'dp50' | 'full'>('dp50');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Brief state
  const [brief, setBrief] = useState<OrderBrief>({
    fullName: '',
    brandName: '',
    whatsapp: '',
    email: '',
    socialHandle: '',
    city: '',
    businessSector: '',
    websiteGoal: '',
    productCount: '',
    colorTones: ['Obsidian', 'Vermilion'],
    referenceUrl: '',
    desiredDomain: '',
    targetPlatforms: ['Instagram', 'TikTok'],
    contentGoal: '',
    targetAudience: '',
    captionTone: '',
    driveUrl: '',
    uploadedFiles: [],
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Payment Gateway Modal state
  const [pgOpen, setPgOpen] = useState(false);
  const [pgTab, setPgTab] = useState<'qris' | 'va' | 'ewallet'>('qris');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('QRIS');
  const [submitting, setSubmitting] = useState(false);

  const totals = calculateCartTotals(cart, PRODUCTS, appliedCoupon, paymentScheme);

  if (cart.length === 0) {
    return (
      <section className="max-w-[900px] mx-auto px-4 md:px-6 py-24 text-center">
        <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-10 md:p-14 space-y-4">
          <h1 className="font-display text-2xl font-bold uppercase">{t.checkout.emptyCartTitle}</h1>
          <p className="text-sm text-[var(--muted-foreground)] max-w-md mx-auto">
            {t.checkout.emptyCartDesc}
          </p>
          <div className="pt-2">
            <Button variant="primary" size="lg" onClick={() => navigate('/', {}, 'layanan')}>
              {t.cart.browseBtn}
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const toggleChip = (field: 'colorTones' | 'targetPlatforms', value: string) => {
    setBrief((prev) => {
      const current = prev[field] || [];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [field]: next };
    });
  };

  const [uploadingFile, setUploadingFile] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showToast(
        locale === 'id'
          ? 'Ukuran file melebihi batas maksimal 5 MB.'
          : 'File size exceeds the 5 MB limit.'
      );
      return;
    }

    setUploadingFile(true);
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const json = (await res.json()) as {
        ok?: boolean;
        path?: string;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.path) {
        showToast(
          json.error ||
            (locale === 'id' ? 'Gagal mengunggah file.' : 'Failed to upload file.')
        );
        return;
      }

      setBrief((prev) => ({
        ...prev,
        uploadedFiles: [
          ...(prev.uploadedFiles || []),
          {
            name: file.name,
            size: file.size,
            type: file.type,
            storagePath: json.path,
          },
        ],
      }));
      showToast(
        locale === 'id'
          ? `${file.name} berhasil diunggah!`
          : `${file.name} uploaded successfully!`
      );
    } catch {
      showToast(
        locale === 'id'
          ? 'Gagal mengunggah file. Periksa koneksi Anda.'
          : 'Upload failed. Please check your connection.'
      );
    } finally {
      setUploadingFile(false);
      e.target.value = '';
    }
  };

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === 'HEMAT10') {
      setAppliedCoupon('HEMAT10');
      setCouponMsg({ ok: true, text: t.checkout.couponApplied });
    } else {
      setAppliedCoupon(null);
      setCouponMsg({ ok: false, text: t.checkout.couponInvalid });
    }
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (!brief.fullName.trim()) {
      nextErrors.fullName = locale === 'id' ? 'Nama lengkap wajib diisi.' : 'Full name is required.';
    }
    if (!brief.brandName.trim()) {
      nextErrors.brandName = locale === 'id' ? 'Nama bisnis wajib diisi.' : 'Brand name is required.';
    }
    if (!validateWhatsApp(brief.whatsapp)) {
      nextErrors.whatsapp =
        locale === 'id'
          ? 'Masukkan nomor WhatsApp valid (awalan 08 atau +62).'
          : 'Enter a valid Indonesian WhatsApp number (08 or +62).';
    }
    if (!validateEmail(brief.email)) {
      nextErrors.email =
        locale === 'id' ? 'Masukkan alamat email aktif yang valid.' : 'Enter a valid active email address.';
    }
    if (totals.hasSmmOrBundling && !(brief.socialHandle || '').trim()) {
      nextErrors.socialHandle =
        locale === 'id'
          ? 'Username IG/TikTok wajib untuk paket SMM/Bundling.'
          : 'IG/TikTok handle is required for SMM/Bundling.';
    }
    if (!agreedTerms) {
      nextErrors.terms =
        locale === 'id'
          ? 'Anda wajib menyetujui Syarat & Ketentuan.'
          : 'You must agree to the Terms & Conditions.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleOpenGateway = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast(
        locale === 'id'
          ? 'Mohon lengkapi kolom wajib terlebih dahulu.'
          : 'Please complete the required fields first.'
      );
      return;
    }
    setPgOpen(true);
  };

  const handlePayWithMidtrans = async () => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const orderItemsPayload = cart
        .map((item) => {
          const p = getProductBySku(item.sku);
          if (!p) return null;
          const unitPrice = getProductUnitPrice(p, item.smmPeriod);
          return {
            sku: p.sku,
            title: p.name[locale],
            unitPrice,
            quantity: item.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      const dbRes = await createOrder({
        customerName: brief.fullName.trim(),
        customerEmail: brief.email.trim(),
        customerPhone: brief.whatsapp.trim(),
        companyName: brief.brandName.trim(),
        items: orderItemsPayload,
        discountAmount: totals.discountAmount,
        brief: brief as unknown as Record<string, unknown>,
      });

      if (!dbRes.ok) {
        showToast(dbRes.error);
        return;
      }

      const orderCode = dbRes.data.orderCode;
      const snapRes = await initiateMidtransPayment({
        orderCode,
        chargeAmount: totals.amountDueNow,
        label:
          totals.effectiveScheme === 'dp50'
            ? `DP 50% ${orderCode}`
            : `Pelunasan ${orderCode}`,
      });

      if (!snapRes.ok) {
        showToast(snapRes.error);
        return;
      }

      const buildLocalOrder = (status: PaymentStatus): Order => {
        const now = new Date();
        return {
          orderCode,
          createdAt: now.toISOString(),
          locale,
          paymentScheme: totals.effectiveScheme,
          paymentStatus: status,
          paymentMethod: selectedMethod,
          items: cart
            .map((item) => {
              const p = getProductBySku(item.sku);
              if (!p) return null;
              const unitPrice = getProductUnitPrice(p, item.smmPeriod);
              return {
                sku: p.sku,
                name: p.name,
                category: p.category,
                unitPrice,
                quantity: item.quantity,
                smmPeriod: item.smmPeriod,
                lineTotal: unitPrice * item.quantity,
              };
            })
            .filter((x): x is NonNullable<typeof x> => Boolean(x)),
          subtotal: totals.subtotal,
          couponCode: totals.couponCode,
          discountAmount: totals.discountAmount,
          totalAmount: totals.totalAmount,
          amountPaid:
            status === 'PAID' || status === 'DP_PAID' ? totals.amountDueNow : 0,
          remainingBalance:
            status === 'PAID'
              ? 0
              : status === 'DP_PAID'
              ? totals.remainingBalance
              : totals.amountDueNow,
          brief,
          trackFlowType: totals.hasWebOrBundling ? 'web_bundling' : 'smm',
          currentStep: status === 'PAID' || status === 'DP_PAID' ? 2 : 1,
          logs: [
            {
              id: `log-midtrans-${now.getTime()}`,
              timestamp: `${now.toLocaleString('id-ID')} WIB`,
              stepNumber: 1,
              title: {
                id: 'Transaksi Midtrans Dibuat',
                en: 'Midtrans Transaction Created',
              },
              description: {
                id: `Status pembayaran saat ini: ${status}. Verifikasi final dikonfirmasi otomatis melalui webhook Midtrans.`,
                en: `Current payment status: ${status}. Final confirmation is synced via Midtrans webhook.`,
              },
            },
          ],
        };
      };

      setPgOpen(false);

      if (typeof window !== 'undefined' && window.snap) {
        window.snap.pay(snapRes.data.token, {
          onSuccess: () => {
            saveOrder(
              buildLocalOrder(totals.effectiveScheme === 'dp50' ? 'DP_PAID' : 'PAID')
            );
            clearCart();
            navigate('/payment/status', { order: orderCode });
          },
          onPending: () => {
            saveOrder(buildLocalOrder('PENDING'));
            navigate('/payment/status', { order: orderCode });
          },
          onError: () => {
            saveOrder(buildLocalOrder('FAILED'));
            navigate('/payment/status', { order: orderCode });
          },
          onClose: () => {
            saveOrder(buildLocalOrder('PENDING'));
            showToast(
              locale === 'id'
                ? 'Popup pembayaran ditutup. Pesanan disimpan sebagai Pending.'
                : 'Payment popup closed. Order saved as Pending.'
            );
          },
        });
      } else {
        saveOrder(buildLocalOrder('PENDING'));
        window.location.href = snapRes.data.redirectUrl;
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleSimulatePayment = async (outcome: 'success' | 'pending' | 'failed') => {
    if (submitting) return;
    setSubmitting(true);

    try {
      const orderItemsPayload = cart
        .map((item) => {
          const p = getProductBySku(item.sku);
          if (!p) return null;
          const unitPrice = getProductUnitPrice(p, item.smmPeriod);
          return {
            sku: p.sku,
            title: p.name[locale],
            unitPrice,
            quantity: item.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x));

      let orderCode = generateOrderCode();
      if (outcome !== 'failed') {
        const dbRes = await createOrder({
          customerName: brief.fullName.trim(),
          customerEmail: brief.email.trim(),
          customerPhone: brief.whatsapp.trim(),
          companyName: brief.brandName.trim(),
          items: orderItemsPayload,
          discountAmount: totals.discountAmount,
          brief: brief as unknown as Record<string, unknown>,
        });
        if (dbRes.ok) {
          orderCode = dbRes.data.orderCode;
        } else {
          showToast(dbRes.error);
          return;
        }
      }

    const now = new Date();
    const nowLabel = now.toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    let paymentStatus: PaymentStatus = 'FAILED';
    let amountPaid = 0;
    let remainingBalance = totals.totalAmount;
    let currentStep = 1;

    if (outcome === 'success') {
      paymentStatus = totals.effectiveScheme === 'dp50' ? 'DP_PAID' : 'PAID';
      amountPaid = totals.amountDueNow;
      remainingBalance = totals.remainingBalance;
      currentStep = 2;
    } else if (outcome === 'pending') {
      paymentStatus = 'PENDING';
      amountPaid = 0;
      remainingBalance = totals.amountDueNow;
      currentStep = 1;
    }

    const order: Order = {
      orderCode,
      createdAt: now.toISOString(),
      expiresAt:
        outcome === 'pending'
          ? new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString()
          : undefined,
      locale,
      paymentScheme: totals.effectiveScheme,
      paymentStatus,
      paymentMethod: selectedMethod,
      items: cart
        .map((item) => {
          const p = getProductBySku(item.sku);
          if (!p) return null;
          const unitPrice = getProductUnitPrice(p, item.smmPeriod);
          return {
            sku: p.sku,
            name: p.name,
            category: p.category,
            unitPrice,
            quantity: item.quantity,
            smmPeriod: item.smmPeriod,
            lineTotal: unitPrice * item.quantity,
          };
        })
        .filter((x): x is NonNullable<typeof x> => Boolean(x)),
      subtotal: totals.subtotal,
      couponCode: totals.couponCode,
      discountAmount: totals.discountAmount,
      totalAmount: totals.totalAmount,
      amountPaid,
      remainingBalance,
      brief,
      trackFlowType: totals.hasWebOrBundling ? 'web_bundling' : 'smm',
      currentStep,
      logs: [
        {
          id: `log-init-${now.getTime()}`,
          timestamp: `${nowLabel} WIB`,
          stepNumber: 1,
          title:
            outcome === 'success'
              ? {
                  id:
                    paymentStatus === 'DP_PAID'
                      ? 'Simulasi Pembayaran DP 50% Dikonfirmasi'
                      : 'Simulasi Pembayaran Lunas Dikonfirmasi',
                  en:
                    paymentStatus === 'DP_PAID'
                      ? 'Simulated 50% DP Payment Confirmed'
                      : 'Simulated Full Payment Confirmed',
                }
              : outcome === 'pending'
              ? {
                  id: 'Pesanan Berhasil Dibuat — Menunggu Pembayaran',
                  en: 'Order Created — Awaiting Payment',
                }
              : {
                  id: 'Simulasi Transaksi Gagal / Kedaluwarsa',
                  en: 'Simulated Transaction Failed / Expired',
                },
          description:
            outcome === 'success'
              ? {
                  id: `Simulasi: pencatatan pembayaran sebesar ${formatCurrency(amountPaid, 'id')} melalui ${selectedMethod} berhasil. Belum terhubung ke payment gateway, webhook, atau pengiriman email/WA live.`,
                  en: `Simulation: payment of ${formatCurrency(amountPaid, 'en')} via ${selectedMethod} recorded locally. Not yet connected to live gateway, webhooks, or automated email/WA.`,
                }
              : outcome === 'pending'
              ? {
                  id: `Pesanan berhasil dibuat (mode demo) dan menunggu pembayaran via ${selectedMethod}. Pratinjau notifikasi "Pesanan Dibuat" dipisahkan dari konfirmasi pembayaran.`,
                  en: `Order created in demo mode and awaiting payment via ${selectedMethod}. The "Order Created" preview is separated from payment confirmation.`,
                }
              : {
                  id: 'Tidak ada saldo yang terpotong. Anda dapat melakukan checkout ulang kapan saja.',
                  en: 'No funds were charged. You may check out again anytime.',
                },
        },
      ],
    };

      saveOrder(order);
      if (outcome === 'success') {
        clearCart();
      }
      setPgOpen(false);
      navigate('/payment/status', { order: orderCode });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 py-12 lg:py-16">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t.checkout.backHome}</span>
      </button>

      <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold uppercase mb-8">
        {t.checkout.title}
      </h1>

      <form onSubmit={handleOpenGateway} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT 65%: Form Blocks */}
        <div className="lg:col-span-8 space-y-6">
          {/* Block 1: Identity */}
          <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 md:p-8 space-y-5">
            <h2 className="font-display text-base md:text-lg font-bold uppercase">
              {t.checkout.block1Title}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="fullName">{t.checkout.fullName} *</Label>
                <Input
                  id="fullName"
                  value={brief.fullName}
                  onChange={(e) => setBrief({ ...brief, fullName: e.target.value })}
                  placeholder="Contoh: Raka Pratama"
                />
                {errors.fullName && (
                  <p className="text-xs text-[var(--status-danger)] mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <Label htmlFor="brandName">{t.checkout.brandName} *</Label>
                <Input
                  id="brandName"
                  value={brief.brandName}
                  onChange={(e) => setBrief({ ...brief, brandName: e.target.value })}
                  placeholder="Contoh: Kopi Senja Nusantara"
                />
                {errors.brandName && (
                  <p className="text-xs text-[var(--status-danger)] mt-1">{errors.brandName}</p>
                )}
              </div>

              <div>
                <Label htmlFor="whatsapp">{t.checkout.whatsapp} *</Label>
                <Input
                  id="whatsapp"
                  value={brief.whatsapp}
                  onChange={(e) => setBrief({ ...brief, whatsapp: e.target.value })}
                  placeholder="081234567890"
                />
                {errors.whatsapp && (
                  <p className="text-xs text-[var(--status-danger)] mt-1">{errors.whatsapp}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">{t.checkout.email} *</Label>
                <Input
                  id="email"
                  type="email"
                  value={brief.email}
                  onChange={(e) => setBrief({ ...brief, email: e.target.value })}
                  placeholder="nama@bisnisanda.id"
                />
                {errors.email && (
                  <p className="text-xs text-[var(--status-danger)] mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <Label htmlFor="socialHandle">
                  {t.checkout.socialHandle} {totals.hasSmmOrBundling ? '*' : ''}
                </Label>
                <Input
                  id="socialHandle"
                  value={brief.socialHandle || ''}
                  onChange={(e) => setBrief({ ...brief, socialHandle: e.target.value })}
                  placeholder="@namabrand.id"
                />
                {errors.socialHandle && (
                  <p className="text-xs text-[var(--status-danger)] mt-1">{errors.socialHandle}</p>
                )}
              </div>

              <div>
                <Label htmlFor="city">{t.checkout.city}</Label>
                <Input
                  id="city"
                  value={brief.city || ''}
                  onChange={(e) => setBrief({ ...brief, city: e.target.value })}
                  placeholder="Bandung / Jakarta"
                />
              </div>
            </div>
          </div>

          {/* Block 2: Dynamic Brief */}
          <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 md:p-8 space-y-6">
            <h2 className="font-display text-base md:text-lg font-bold uppercase">
              {t.checkout.block2Title}
            </h2>

            {totals.hasWebOrBundling && (
              <div className="space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  {t.checkout.webSectionTitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessSector">{t.checkout.businessSector}</Label>
                    <Input
                      id="businessSector"
                      value={brief.businessSector || ''}
                      onChange={(e) => setBrief({ ...brief, businessSector: e.target.value })}
                      placeholder="F&B / Fashion / Skincare"
                    />
                  </div>
                  <div>
                    <Label htmlFor="websiteGoal">{t.checkout.websiteGoal}</Label>
                    <Input
                      id="websiteGoal"
                      value={brief.websiteGoal || ''}
                      onChange={(e) => setBrief({ ...brief, websiteGoal: e.target.value })}
                      placeholder="Katalog WA / Toko Online"
                    />
                  </div>
                  <div>
                    <Label htmlFor="productCount">{t.checkout.productCount}</Label>
                    <Input
                      id="productCount"
                      value={brief.productCount || ''}
                      onChange={(e) => setBrief({ ...brief, productCount: e.target.value })}
                      placeholder="15–20 produk"
                    />
                  </div>
                  <div>
                    <Label htmlFor="desiredDomain">{t.checkout.desiredDomain}</Label>
                    <Input
                      id="desiredDomain"
                      value={brief.desiredDomain || ''}
                      onChange={(e) => setBrief({ ...brief, desiredDomain: e.target.value })}
                      placeholder="namabrand.com"
                    />
                  </div>
                </div>

                <div>
                  <Label>{t.checkout.colorTone}</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {COLOR_TONES.map((tone) => {
                      const active = (brief.colorTones || []).includes(tone);
                      return (
                        <button
                          key={tone}
                          type="button"
                          onClick={() => toggleChip('colorTones', tone)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[var(--primary)] border-[var(--primary)] text-[var(--primary-foreground)]'
                              : 'bg-[var(--muted)] border-[var(--border)] text-[var(--foreground)]'
                          }`}
                        >
                          {tone}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {totals.hasSmmOrBundling && (
              <div className="space-y-4 pt-4 border-t border-[var(--border)]">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  {t.checkout.smmSectionTitle}
                </p>

                <div>
                  <Label>{t.checkout.targetPlatforms}</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {PLATFORMS.map((plat) => {
                      const active = (brief.targetPlatforms || []).includes(plat);
                      return (
                        <button
                          key={plat}
                          type="button"
                          onClick={() => toggleChip('targetPlatforms', plat)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[var(--secondary)] border-[var(--secondary)] text-[var(--secondary-foreground)]'
                              : 'bg-[var(--muted)] border-[var(--border)] text-[var(--foreground)]'
                          }`}
                        >
                          {plat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="contentGoal">{t.checkout.contentGoal}</Label>
                    <Input
                      id="contentGoal"
                      value={brief.contentGoal || ''}
                      onChange={(e) => setBrief({ ...brief, contentGoal: e.target.value })}
                      placeholder="Brand awareness & order WA"
                    />
                  </div>
                  <div>
                    <Label htmlFor="captionTone">{t.checkout.captionTone}</Label>
                    <Input
                      id="captionTone"
                      value={brief.captionTone || ''}
                      onChange={(e) => setBrief({ ...brief, captionTone: e.target.value })}
                      placeholder="Santai & persuasif"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Asset Upload & Drive URL */}
            <div className="space-y-4 pt-4 border-t border-[var(--border)]">
              <div>
                <Label htmlFor="driveUrl">{t.checkout.driveUrl}</Label>
                <Input
                  id="driveUrl"
                  value={brief.driveUrl || ''}
                  onChange={(e) => setBrief({ ...brief, driveUrl: e.target.value })}
                  placeholder="https://drive.google.com/..."
                />
                <p className="text-[11px] text-[var(--muted-foreground)] mt-1">
                  {t.checkout.driveNote}
                </p>
              </div>

              <div>
                <Label htmlFor="assetUpload">{t.checkout.uploadLabel}</Label>
                <label
                  htmlFor="assetUpload"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--muted)]/50 hover:bg-[var(--muted)] px-4 py-5 text-xs font-semibold text-[var(--muted-foreground)] cursor-pointer transition-colors"
                >
                  <Upload className="w-4 h-4 text-[var(--primary)]" />
                  <span>
                    {uploadingFile
                      ? locale === 'id'
                        ? 'Mengunggah file...'
                        : 'Uploading file...'
                      : locale === 'id'
                      ? 'Pilih file logo / foto contoh'
                      : 'Choose logo / sample file'}
                  </span>
                  <input
                    id="assetUpload"
                    type="file"
                    accept=".png,.jpg,.jpeg,.webp,.svg,.pdf"
                    onChange={handleFileChange}
                    disabled={uploadingFile}
                    className="sr-only"
                  />
                </label>
                {brief.uploadedFiles && brief.uploadedFiles.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-[var(--foreground)]">
                    {brief.uploadedFiles.map((f) => (
                      <li key={f.name} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--status-success)]" />
                        <span>
                          {f.name} ({Math.round(f.size / 1024)} KB)
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <Label htmlFor="notes">{t.checkout.notesLabel}</Label>
                <Textarea
                  id="notes"
                  value={brief.notes || ''}
                  onChange={(e) => setBrief({ ...brief, notes: e.target.value })}
                  placeholder={locale === 'id' ? 'Info promo pembukaan, referensi visual, dll.' : 'Opening promo info, visual references, etc.'}
                />
              </div>
            </div>
          </div>

          {/* Block 3: Coupon & Payment Scheme */}
          <div className="rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 md:p-8 space-y-6">
            <h2 className="font-display text-base md:text-lg font-bold uppercase">
              {t.checkout.block3Title}
            </h2>

            {/* Coupon */}
            <div>
              <Label htmlFor="coupon">{t.checkout.couponPlaceholder}</Label>
              <div className="flex gap-2">
                <Input
                  id="coupon"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="HEMAT10"
                />
                <Button type="button" variant="secondary" onClick={handleApplyCoupon}>
                  {t.checkout.applyCoupon}
                </Button>
              </div>
              {couponMsg && (
                <p
                  className={`text-xs font-semibold mt-1.5 ${
                    couponMsg.ok ? 'text-[var(--status-success)]' : 'text-[var(--status-danger)]'
                  }`}
                >
                  {couponMsg.text}
                </p>
              )}
            </div>

            {/* Payment Scheme Radio */}
            <div className="space-y-2.5">
              <Label>{t.checkout.paymentSchemeTitle}</Label>
              {totals.dpEligible ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentScheme('dp50')}
                    className={`text-left rounded-2xl p-4 border-2 transition-colors cursor-pointer ${
                      paymentScheme === 'dp50'
                        ? 'border-[var(--primary)] bg-[var(--primary)]/10'
                        : 'border-[var(--border)] bg-[var(--card)]'
                    }`}
                  >
                    <p className="text-sm font-bold">{t.checkout.dpOptionTitle}</p>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                      {t.checkout.dpOptionDesc}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentScheme('full')}
                    className={`text-left rounded-2xl p-4 border-2 transition-colors cursor-pointer ${
                      paymentScheme === 'full'
                        ? 'border-[var(--primary)] bg-[var(--primary)]/10'
                        : 'border-[var(--border)] bg-[var(--card)]'
                    }`}
                  >
                    <p className="text-sm font-bold">{t.checkout.fullOptionTitle}</p>
                    <p className="text-xs text-[var(--muted-foreground)] mt-1">
                      {t.checkout.fullOptionDesc}
                    </p>
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl p-4 bg-[var(--muted)] border border-[var(--border)] flex items-center gap-2.5 text-xs font-semibold">
                  <Lock className="w-4 h-4 text-[var(--primary)] shrink-0" />
                  <span>{t.checkout.smmOnlyLock}</span>
                </div>
              )}
            </div>

            {/* Terms Checkbox */}
            <div>
              <label className="flex items-start gap-3 cursor-pointer text-xs leading-relaxed">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  className="mt-0.5 w-4 h-4 accent-[#F24810]"
                />
                <span>
                  {t.checkout.termsAgreePrefix}{' '}
                  <button
                    type="button"
                    onClick={() => navigate('/syarat-ketentuan')}
                    className="font-bold text-[var(--primary)] underline cursor-pointer"
                  >
                    {t.checkout.termsLink}
                  </button>
                  .
                </span>
              </label>
              {errors.terms && (
                <p className="text-xs text-[var(--status-danger)] mt-1.5">{errors.terms}</p>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT 35%: Sticky Order Summary */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-[var(--card)] border border-[var(--border)] p-6 space-y-5">
          <h2 className="font-display text-base font-bold uppercase pb-3 border-b border-[var(--border)]">
            {t.checkout.summaryTitle}
          </h2>

          <div className="space-y-3">
            {cart.map((item) => {
              const p = getProductBySku(item.sku);
              if (!p) return null;
              return (
                <div key={item.sku} className="flex items-start justify-between gap-3 text-xs">
                  <div>
                    <p className="font-bold text-[var(--foreground)]">{p.name[locale]}</p>
                    <p className="font-mono-code text-[10px] text-[var(--muted-foreground)]">
                      {p.sku}
                      {p.category === 'smm' ? ` · ${item.smmPeriod} Bln` : ''}
                    </p>
                  </div>
                  <span className="font-semibold tabular-nums shrink-0">
                    {formatCurrency(getProductUnitPrice(p, item.smmPeriod) * item.quantity, locale)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[var(--border)] space-y-2 text-sm">
            <div className="flex justify-between text-[var(--muted-foreground)]">
              <span>{t.cart.subtotal}</span>
              <span className="tabular-nums">{formatCurrency(totals.subtotal, locale)}</span>
            </div>
            {totals.discountAmount > 0 && (
              <div className="flex justify-between text-[var(--status-success)] font-semibold">
                <span>
                  {t.checkout.discount} ({totals.couponCode})
                </span>
                <span className="tabular-nums">
                  - {formatCurrency(totals.discountAmount, locale)}
                </span>
              </div>
            )}
            <div className="flex justify-between font-semibold">
              <span>{t.checkout.total}</span>
              <span className="tabular-nums">{formatCurrency(totals.totalAmount, locale)}</span>
            </div>
            <div className="pt-3 border-t border-[var(--border)] flex justify-between items-baseline">
              <span className="font-bold">{t.checkout.dueNow}</span>
              <span className="font-display text-xl font-bold text-[var(--primary)] tabular-nums">
                {formatCurrency(totals.amountDueNow, locale)}
              </span>
            </div>
            {totals.remainingBalance > 0 && (
              <div className="flex justify-between text-xs text-[var(--muted-foreground)]">
                <span>{t.checkout.remaining}</span>
                <span className="font-semibold tabular-nums">
                  {formatCurrency(totals.remainingBalance, locale)}
                </span>
              </div>
            )}
          </div>

          <Button type="submit" variant="primary" size="lg" className="w-full">
            <span>
              {t.checkout.payNow} — {formatCurrency(totals.amountDueNow, locale)}
            </span>
          </Button>

          <p className="text-[11px] text-center text-[var(--muted-foreground)] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--primary)] shrink-0" />
            <span>{t.checkout.currencyNote}</span>
          </p>
        </aside>
      </form>

      {/* Simulated Payment Gateway Modal */}
      <Dialog
        open={pgOpen}
        onClose={() => setPgOpen(false)}
        title={t.checkout.pgTitle}
        maxWidth="max-w-lg"
      >
        <div className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <StatusBadge tone="warning">{t.checkout.pgDemoTag}</StatusBadge>
            <span className="font-display text-lg font-bold text-[var(--primary)] tabular-nums">
              {formatCurrency(totals.amountDueNow, locale)}
            </span>
          </div>

          {/* Payment channel tabs */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'qris', label: 'QRIS', icon: QrCode, method: 'QRIS' as PaymentMethod },
              { id: 'va', label: 'Virtual Account', icon: CreditCard, method: 'VA_BCA' as PaymentMethod },
              { id: 'ewallet', label: 'E-Wallet', icon: Wallet, method: 'GOPAY' as PaymentMethod },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setPgTab(tab.id as 'qris' | 'va' | 'ewallet');
                    setSelectedMethod(tab.method);
                  }}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl border text-xs font-semibold cursor-pointer transition-colors ${
                    pgTab === tab.id
                      ? 'border-[var(--primary)] bg-[var(--primary)]/10 text-[var(--foreground)]'
                      : 'border-[var(--border)] text-[var(--muted-foreground)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Channel preview */}
          <div className="rounded-2xl p-5 bg-[var(--muted)]/60 border border-[var(--border)] text-center space-y-2">
            {pgTab === 'qris' && (
              <>
                <div className="w-28 h-28 mx-auto rounded-xl bg-white text-[#0B0B0C] flex items-center justify-center border border-[var(--border)]">
                  <QrCode className="w-20 h-20" />
                </div>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {locale === 'id'
                    ? 'Scan QRIS demo menggunakan aplikasi bank / e-wallet apa pun.'
                    : 'Scan demo QRIS using any bank or e-wallet app.'}
                </p>
              </>
            )}

            {pgTab === 'va' && (
              <div className="grid grid-cols-2 gap-2">
                {(['VA_BCA', 'VA_BRI', 'VA_BNI', 'VA_MANDIRI'] as PaymentMethod[]).map((va) => (
                  <button
                    key={va}
                    type="button"
                    onClick={() => setSelectedMethod(va)}
                    className={`p-3 rounded-xl border text-xs font-bold cursor-pointer ${
                      selectedMethod === va
                        ? 'border-[var(--primary)] bg-[var(--card)] text-[var(--primary)]'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]'
                    }`}
                  >
                    {va.replace('VA_', 'Bank ')}
                  </button>
                ))}
              </div>
            )}

            {pgTab === 'ewallet' && (
              <div className="grid grid-cols-3 gap-2">
                {(['GOPAY', 'OVO', 'DANA'] as PaymentMethod[]).map((ew) => (
                  <button
                    key={ew}
                    type="button"
                    onClick={() => setSelectedMethod(ew)}
                    className={`p-3 rounded-xl border text-xs font-bold cursor-pointer flex flex-col items-center gap-1 ${
                      selectedMethod === ew
                        ? 'border-[var(--primary)] bg-[var(--card)] text-[var(--primary)]'
                        : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]'
                    }`}
                  >
                    <Smartphone className="w-4 h-4" />
                    <span>{ew}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Midtrans Snap Action + Demo Simulation Fallback */}
          <div className="space-y-2 pt-2">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              disabled={submitting}
              onClick={handlePayWithMidtrans}
            >
              {submitting
                ? locale === 'id'
                  ? 'Membuka Midtrans...'
                  : 'Opening Midtrans...'
                : locale === 'id'
                ? 'Bayar via Midtrans Snap (Sandbox)'
                : 'Pay via Midtrans Snap (Sandbox)'}
            </Button>
            <p className="text-[11px] text-center text-[var(--muted-foreground)] pt-1">
              {locale === 'id'
                ? 'Atau gunakan simulasi lokal selama key Midtrans belum diisi:'
                : 'Or use local simulation before Midtrans keys are configured:'}
            </p>
            <Button
              variant="outline"
              size="md"
              className="w-full"
              disabled={submitting}
              onClick={() => handleSimulatePayment('success')}
            >
              {t.checkout.pgSimSuccess}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              disabled={submitting}
              onClick={() => handleSimulatePayment('pending')}
            >
              {t.checkout.pgSimPending}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full text-[var(--status-danger)]"
              disabled={submitting}
              onClick={() => handleSimulatePayment('failed')}
            >
              {t.checkout.pgSimFailed}
            </Button>
          </div>
        </div>
      </Dialog>
    </section>
  );
}
