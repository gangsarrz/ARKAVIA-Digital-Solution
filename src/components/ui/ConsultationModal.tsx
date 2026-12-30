'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Globe,
  Info,
  Layers,
  MessageCircle,
  Palette,
  Send,
  Share2,
  ShoppingBag,
  Wrench,
  Code2,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Button, Dialog } from './Primitives';
import { useLocale } from '../layout/LocaleProvider';
import { useApp } from '../layout/AppContext';
import {
  buildWhatsAppUrl,
  formatCurrency,
  validateEmail,
  validateWhatsApp,
} from '../../utils/logic';
import {
  CONSULT_SERVICES,
  buildAdaptiveWaMessage,
  getFlowSteps,
  getQuestionsForService,
  recommendSkuForAnswers,
  resolveServiceOption,
  type ConsultNeedQuestion,
  type ConsultServiceId,
} from '../../utils/consultFlow';
import { getProductBySku } from '../../data/products';
import { ARKAVIA_CONFIG } from '../../config/site';
import { submitConsultation } from '@/actions/consultation.actions';

const SERVICE_ICONS: Record<ConsultServiceId, React.ComponentType<{ className?: string }>> = {
  bundling: Layers,
  web: Globe,
  smm: Share2,
  care: Wrench,
  creative: Palette,
  custom: Code2,
};

const BUDGET_OPTIONS = {
  id: [
    'Belum ditentukan',
    'Di bawah Rp1.000.000',
    'Rp1.000.000 – Rp2.500.000',
    'Rp2.500.000 – Rp5.000.000',
    'Di atas Rp5.000.000',
  ],
  en: [
    'Not decided yet',
    'Under IDR 1,000,000',
    'IDR 1,000,000 – 2,500,000',
    'IDR 2,500,000 – 5,000,000',
    'Above IDR 5,000,000',
  ],
};

interface ConsultationLead {
  id: string;
  createdAt: string;
  name: string;
  businessName: string;
  contact: string;
  businessType: string;
  service: string;
  packageSku?: string;
  packageName?: string;
  answers: Partial<Record<ConsultNeedQuestion['key'], string>>;
  budget: string;
  notes: string;
  status: 'New Lead';
  source: 'Adaptive Website Form (Demo)';
}

export function ConsultationModal() {
  const { t } = useLocale();
  const { consultOpen, consultService, closeConsultation } = useApp();

  return (
    <Dialog
      open={consultOpen}
      onClose={closeConsultation}
      title={t.consult.title}
      maxWidth="max-w-xl"
    >
      {consultOpen && (
        <AdaptiveConsultationFlow
          key={consultService || 'default'}
          initialService={consultService}
        />
      )}
    </Dialog>
  );
}

function AdaptiveConsultationFlow({ initialService }: { initialService?: string }) {
  const { locale, t } = useLocale();
  const { addToCart, closeConsultation, navigate, showToast } = useApp();

  const initialOption = resolveServiceOption(initialService);
  const [serviceId, setServiceId] = useState<ConsultServiceId>(initialOption.id);
  const [stepIndex, setStepIndex] = useState<number>(initialService ? 1 : 0);
  const [answers, setAnswers] = useState<Partial<Record<ConsultNeedQuestion['key'], string>>>({});
  const [selectedSku, setSelectedSku] = useState<string | null>(null);

  // Brief / Contact
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [contact, setContact] = useState('');
  const [showOptional, setShowOptional] = useState(false);
  const [businessType, setBusinessType] = useState('');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[locale][0]);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<ConsultationLead | null>(null);

  const selectedService = useMemo(
    () => CONSULT_SERVICES.find((s) => s.id === serviceId) || CONSULT_SERVICES[0],
    [serviceId]
  );
  const steps = useMemo(() => getFlowSteps(serviceId), [serviceId]);
  const currentStep = steps[Math.min(stepIndex, steps.length - 1)];
  const questions = useMemo(() => getQuestionsForService(serviceId), [serviceId]);
  const recommendedSku = useMemo(
    () => recommendSkuForAnswers(serviceId, answers),
    [serviceId, answers]
  );
  const activeSku = selectedSku || recommendedSku;
  const activeProduct = activeSku ? getProductBySku(activeSku) : undefined;

  const stepLabels: Record<(typeof steps)[number], string> = {
    service: locale === 'id' ? 'Layanan' : 'Service',
    needs: locale === 'id' ? 'Kebutuhan' : 'Needs',
    package: locale === 'id' ? 'Paket' : 'Package',
    brief: locale === 'id' ? 'Brief & Kontak' : 'Brief & Contact',
  };

  const handleSelectService = (id: ConsultServiceId) => {
    setServiceId(id);
    setAnswers({});
    setSelectedSku(null);
    setError(null);
    setStepIndex(1);
  };

  const handleNext = () => {
    setError(null);
    if (currentStep === 'needs') {
      const firstQuestion = questions[0];
      if (firstQuestion && !answers[firstQuestion.key]) {
        setError(
          locale === 'id'
            ? 'Pilih minimal satu opsi agar kami bisa menyesuaikan rekomendasi.'
            : 'Please pick at least one option so we can tailor suggestions.'
        );
        return;
      }
    }
    setStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handleBack = () => {
    setError(null);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleDirectCheckout = (sku: string) => {
    const product = getProductBySku(sku);
    if (!product) return;
    addToCart(sku, 1);
    showToast(`${product.name[locale]} ${t.pricing.addedToast}`);
    closeConsultation();
    navigate('/checkout');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedBiz = businessName.trim();
    const trimmedContact = contact.trim();

    if (trimmedName.length < 2) {
      setError(locale === 'id' ? 'Mohon isi nama lengkap.' : 'Please enter your name.');
      return;
    }
    if (trimmedBiz.length < 2) {
      setError(locale === 'id' ? 'Mohon isi nama bisnis Anda.' : 'Please enter your business name.');
      return;
    }
    const isEmail = validateEmail(trimmedContact);
    const isWa = validateWhatsApp(trimmedContact);
    if (!isEmail && !isWa) {
      setError(
        locale === 'id'
          ? 'Masukkan nomor WhatsApp valid (08 / +62...) atau email aktif.'
          : 'Enter a valid WhatsApp number (08 / +62...) or active email.'
      );
      return;
    }

    const chosenProduct =
      selectedService.hasPackages && activeProduct ? activeProduct : undefined;

    const lead: ConsultationLead = {
      id: `LEAD-${Date.now()}`,
      createdAt: new Date().toISOString(),
      name: trimmedName,
      businessName: trimmedBiz,
      contact: trimmedContact,
      businessType: businessType.trim() || (locale === 'id' ? 'Umum' : 'General'),
      service: selectedService.value,
      packageSku: chosenProduct?.sku,
      packageName: chosenProduct?.name[locale],
      answers,
      budget,
      notes: notes.trim(),
      status: 'New Lead',
      source: 'Adaptive Website Form (Demo)',
    };

    setSubmitting(true);
    setError(null);

    try {
      const summaryParts = [
        chosenProduct ? `Paket: ${chosenProduct.name[locale]}` : null,
        businessType.trim() ? `Jenis usaha: ${businessType.trim()}` : null,
        showOptional && budget ? `Budget: ${budget}` : null,
        notes.trim() ? `Catatan: ${notes.trim()}` : null,
      ].filter(Boolean);

      const res = await submitConsultation({
        name: trimmedName,
        email: isEmail ? trimmedContact : '',
        phone: isWa ? trimmedContact : '',
        businessName: trimmedBiz,
        serviceInterest: selectedService.value,
        message: summaryParts.join(' | '),
      });

      if (res.ok) {
        lead.id = res.data.id;
        showToast(
          locale === 'id'
            ? 'Permintaan konsultasi tersimpan!'
            : 'Consultation request saved!'
        );
      } else {
        setError(res.error);
        return;
      }

      try {
        const existingRaw = localStorage.getItem('arkavia-leads-demo');
        const existing: ConsultationLead[] = existingRaw ? JSON.parse(existingRaw) : [];
        localStorage.setItem('arkavia-leads-demo', JSON.stringify([lead, ...existing].slice(0, 20)));
      } catch {
        // ignore storage errors
      }

      setSubmittedLead(lead);
    } finally {
      setSubmitting(false);
    }
  };

  const resetAll = () => {
    setServiceId(initialOption.id);
    setStepIndex(0);
    setAnswers({});
    setSelectedSku(null);
    setName('');
    setBusinessName('');
    setContact('');
    setBusinessType('');
    setBudget(BUDGET_OPTIONS[locale][0]);
    setNotes('');
    setShowOptional(false);
    setError(null);
    setSubmittedLead(null);
  };

  const waUrl = buildWhatsAppUrl(
    buildAdaptiveWaMessage(locale, {
      serviceLabel: submittedLead?.service || selectedService.label[locale],
      selectedPackageName: submittedLead?.packageName || (selectedService.hasPackages ? activeProduct?.name[locale] : undefined),
      answers: submittedLead?.answers || answers,
      name: submittedLead?.name || name,
      businessName: submittedLead?.businessName || businessName,
      budget: submittedLead?.budget || (showOptional ? budget : undefined),
      notes: submittedLead?.notes || notes,
    })
  );

  const inputClass =
    'w-full h-11 px-3.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50';

  if (submittedLead) {
    return (
      <div className="space-y-4">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--muted)]/40 p-5 space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-base font-bold text-[var(--foreground)]">
                {t.consult.successTitle}
              </h4>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)] mt-1">
                {t.consult.successDesc}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-[var(--card)] border border-[var(--border)] rounded-xl p-4">
            <div>
              <p className="text-[var(--muted-foreground)]">{t.consult.fields.service}</p>
              <p className="font-semibold text-[var(--foreground)] mt-0.5">
                {submittedLead.service}
              </p>
            </div>
            {submittedLead.packageName && (
              <div>
                <p className="text-[var(--muted-foreground)]">
                  {locale === 'id' ? 'Pilihan Paket' : 'Selected Package'}
                </p>
                <p className="font-semibold text-[var(--primary)] mt-0.5">
                  {submittedLead.packageName}
                </p>
              </div>
            )}
            <div>
              <p className="text-[var(--muted-foreground)]">{t.consult.fields.businessName}</p>
              <p className="font-semibold text-[var(--foreground)] mt-0.5">
                {submittedLead.businessName} ({submittedLead.name})
              </p>
            </div>
            <div>
              <p className="text-[var(--muted-foreground)]">{t.consult.fields.contact}</p>
              <p className="font-semibold text-[var(--foreground)] mt-0.5 break-all">
                {submittedLead.contact}
              </p>
            </div>
          </div>

          <p className="text-xs text-[var(--muted-foreground)]">
            {t.consult.responseExpectation}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5">
            {submittedLead.packageSku && (
              <Button
                type="button"
                variant="primary"
                className="flex-1"
                onClick={() => handleDirectCheckout(submittedLead.packageSku!)}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {locale === 'id' ? 'Pesan Paket Ini (Demo)' : 'Order Package (Demo)'}
                </span>
              </Button>
            )}
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] text-xs font-bold hover:opacity-92 transition-opacity"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.consult.waBtn}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ) : (
              <Button
                type="button"
                variant={submittedLead.packageSku ? 'outline' : 'primary'}
                className="flex-1"
                onClick={() =>
                  showToast(
                    locale === 'id'
                      ? `Placeholder WhatsApp: isi nomor resmi di src/config/site.ts (${ARKAVIA_CONFIG.contactEmail})`
                      : `WhatsApp placeholder: configure official number in src/config/site.ts (${ARKAVIA_CONFIG.contactEmail})`
                  )
                }
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.consult.waBtn}</span>
              </Button>
            )}
          </div>

          <button
            type="button"
            onClick={resetAll}
            className="text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:underline cursor-pointer"
          >
            {t.consult.resetBtn}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Progress Indicator */}
      <div className="space-y-2.5" aria-label="Progress langkah konsultasi">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
          {steps.map((step, idx) => {
            const active = idx === stepIndex;
            const done = idx < stepIndex;
            return (
              <button
                key={step}
                type="button"
                disabled={idx > stepIndex}
                onClick={() => idx < stepIndex && setStepIndex(idx)}
                className={`flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[var(--primary)] font-bold'
                    : done
                    ? 'text-[var(--foreground)] cursor-pointer hover:text-[var(--primary)]'
                    : 'text-[var(--muted-foreground)]/60 cursor-default'
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center shrink-0 ${
                    active
                      ? 'bg-[var(--primary)] text-white'
                      : done
                      ? 'bg-[var(--foreground)] text-[var(--background)]'
                      : 'bg-[var(--muted)] text-[var(--muted-foreground)]'
                  }`}
                >
                  {done ? <Check className="w-3 h-3" strokeWidth={3} /> : idx + 1}
                </span>
                <span className="hidden sm:inline">{stepLabels[step]}</span>
              </button>
            );
          })}
        </div>
        <div className="h-1 w-full rounded-full bg-[var(--muted)] overflow-hidden">
          <div
            className="h-full bg-[var(--primary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${serviceId}-${currentStep}`}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* STEP 1: Pilih Layanan */}
          {currentStep === 'service' && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--muted-foreground)]">
                {t.consult.subtitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CONSULT_SERVICES.map((opt) => {
                  const Icon = SERVICE_ICONS[opt.id];
                  const active = opt.id === serviceId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectService(opt.id)}
                      className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 ${
                        active
                          ? 'border-[var(--primary)] bg-[var(--primary)]/8'
                          : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50'
                      }`}
                    >
                      <span className="w-9 h-9 rounded-xl bg-[var(--muted)] text-[var(--foreground)] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[var(--primary)]" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-[var(--foreground)] leading-snug">
                          {opt.label[locale]}
                        </p>
                        <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5 leading-snug">
                          {opt.shortDesc[locale]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Kebutuhan Adaptif */}
          {currentStep === 'needs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">
                  {selectedService.label[locale]}
                </p>
                <span className="text-[11px] text-[var(--muted-foreground)]">
                  {locale === 'id' ? 'Pertanyaan menyesuaikan layanan' : 'Tailored questions'}
                </span>
              </div>

              <div className="space-y-4">
                {questions.map((q) => (
                  <div key={q.key} className="space-y-2">
                    <p className="text-xs sm:text-sm font-bold text-[var(--foreground)]">
                      {q.label[locale]}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {q.options[locale].map((opt) => {
                        const selected = answers[q.key] === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setError(null);
                              setAnswers((prev) => ({ ...prev, [q.key]: opt }));
                            }}
                            className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[var(--primary)] border-[var(--primary)] text-white'
                                : 'bg-[var(--background)] border-[var(--border)] text-[var(--foreground)] hover:border-[var(--primary)]/50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Pilih Paket (Hanya jika layanan memiliki paket standar) */}
          {currentStep === 'package' && (
            <div className="space-y-4">
              <p className="text-sm text-[var(--muted-foreground)]">
                {locale === 'id'
                  ? 'Pilih paket yang paling sesuai, atau lanjut konsultasi dulu jika masih ragu.'
                  : 'Pick a matching package, or continue to consultation if unsure.'}
              </p>

              <div className="space-y-2.5">
                {selectedService.recommendedSkus.map((sku) => {
                  const prod = getProductBySku(sku);
                  if (!prod) return null;
                  const isRec = recommendedSku === sku;
                  const isSelected = activeSku === sku;
                  return (
                    <button
                      key={sku}
                      type="button"
                      onClick={() => setSelectedSku(sku)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[var(--primary)] bg-[var(--primary)]/8'
                          : 'border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/40'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-[var(--foreground)]">
                            {prod.name[locale]}
                          </span>
                          {isRec && (
                            <span className="px-2 py-0.5 rounded-full bg-[var(--primary)] text-white text-[10px] font-bold">
                              {locale === 'id' ? 'Rekomendasi' : 'Suggested'}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
                          {[prod.revisions?.[locale], prod.estimatedDays?.[locale]?.split('(')[0]?.trim()]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display text-sm sm:text-base font-bold text-[var(--foreground)] tabular-nums">
                          {formatCurrency(prod.price, locale)}
                        </p>
                        {prod.allowsDp && (
                          <p className="text-[10px] text-[var(--muted-foreground)] tabular-nums">
                            DP {formatCurrency(prod.dpAmount || Math.round(prod.price * 0.5), locale)}
                          </p>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {activeProduct && (
                <button
                  type="button"
                  onClick={() => handleDirectCheckout(activeProduct.sku)}
                  className="w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] text-xs font-bold hover:opacity-92 transition-opacity cursor-pointer"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>
                    {locale === 'id'
                      ? `Langsung Pesan ${activeProduct.name[locale]} (Demo Checkout)`
                      : `Direct Order ${activeProduct.name[locale]} (Demo Checkout)`}
                  </span>
                </button>
              )}
            </div>
          )}

          {/* STEP 4: Brief Singkat & Kontak */}
          {currentStep === 'brief' && (
            <form id="adaptive-consult-form" onSubmit={handleSubmit} className="space-y-3.5" noValidate>
              <div className="rounded-xl bg-[var(--muted)]/60 border border-[var(--border)] px-3.5 py-2.5 text-xs flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[var(--foreground)]">
                  {selectedService.label[locale]}
                  {selectedService.hasPackages && activeProduct
                    ? ` · ${activeProduct.name[locale]}`
                    : ''}
                </span>
                <span className="text-[11px] text-[var(--muted-foreground)]">
                  {locale === 'id' ? 'Mode Demo Lokal' : 'Local Demo Mode'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="consult-name" className="block text-xs font-semibold">
                    {t.consult.fields.name} *
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={locale === 'id' ? 'cth. Budi Santoso' : 'e.g. Budi Santoso'}
                    className={inputClass}
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="consult-biz" className="block text-xs font-semibold">
                    {t.consult.fields.businessName} *
                  </label>
                  <input
                    id="consult-biz"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder={locale === 'id' ? 'cth. Kopi Senja' : 'e.g. Kopi Senja'}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="consult-contact" className="block text-xs font-semibold">
                  {t.consult.fields.contact} *
                </label>
                <input
                  id="consult-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="0812xxxx / email@bisnis.id"
                  className={inputClass}
                  required
                />
              </div>

              {/* Progressive disclosure for optional details */}
              <div className="border border-[var(--border)] rounded-xl overflow-hidden">
                <button
                  type="button"
                  aria-expanded={showOptional}
                  onClick={() => setShowOptional((prev) => !prev)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]/40 transition-colors cursor-pointer"
                >
                  <span>
                    {locale === 'id'
                      ? 'Informasi Tambahan (Opsional)'
                      : 'Additional Info (Optional)'}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${showOptional ? 'rotate-180' : ''}`}
                  />
                </button>
                {showOptional && (
                  <div className="p-3.5 pt-2 border-t border-[var(--border)] space-y-3 bg-[var(--muted)]/20">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="consult-type" className="block text-xs font-semibold">
                          {t.consult.fields.businessType}
                        </label>
                        <input
                          id="consult-type"
                          type="text"
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          placeholder={locale === 'id' ? 'Kuliner / Jasa / Retail' : 'F&B / Service / Retail'}
                          className={inputClass}
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="consult-budget" className="block text-xs font-semibold">
                          {t.consult.fields.budget}
                        </label>
                        <select
                          id="consult-budget"
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className={inputClass}
                        >
                          {BUDGET_OPTIONS[locale].map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="consult-needs" className="block text-xs font-semibold">
                        {t.consult.fields.needs}
                      </label>
                      <textarea
                        id="consult-needs"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          locale === 'id'
                            ? 'Link referensi, promo, atau catatan khusus...'
                            : 'Reference links, promos, or notes...'
                        }
                        className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)]/70 focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50 resize-none"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-start gap-2 text-[11px] text-[var(--muted-foreground)]">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--primary)]" />
                <span>{t.consult.demoBadge}</span>
              </div>
            </form>
          )}
        </motion.div>
      </AnimatePresence>

      {error && (
        <p
          role="alert"
          className="text-xs font-semibold text-[#DC2626] bg-[#DC2626]/10 border border-[#DC2626]/20 rounded-xl px-3.5 py-2.5"
        >
          {error}
        </p>
      )}

      {/* Navigation Footer */}
      <div className="flex items-center justify-between gap-2.5 pt-2 border-t border-[var(--border)]">
        {stepIndex > 0 ? (
          <Button type="button" variant="outline" onClick={handleBack}>
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{locale === 'id' ? 'Kembali' : 'Back'}</span>
          </Button>
        ) : (
          <span className="text-[11px] text-[var(--muted-foreground)]">
            {locale === 'id' ? 'Pilih salah satu layanan di atas' : 'Pick a service above'}
          </span>
        )}

        {currentStep === 'brief' ? (
          <Button
            type="submit"
            form="adaptive-consult-form"
            variant="primary"
            size="lg"
            disabled={submitting}
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {submitting
                ? locale === 'id'
                  ? 'Mengirim...'
                  : 'Sending...'
                : t.consult.submitBtn}
            </span>
          </Button>
        ) : currentStep === 'service' ? (
          <Button type="button" variant="primary" onClick={handleNext}>
            <span>{locale === 'id' ? 'Lanjut' : 'Next'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        ) : (
          <Button type="button" variant="primary" onClick={handleNext}>
            <span>
              {currentStep === 'package'
                ? locale === 'id'
                  ? 'Lanjut ke Brief'
                  : 'Continue to Brief'
                : locale === 'id'
                ? 'Lanjut'
                : 'Next'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        )}
      </div>
    </div>
  );
}
