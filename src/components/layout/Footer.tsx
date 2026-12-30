'use client';

import React, { useRef } from 'react';
import { ArrowRight, ArrowUpRight, Info, Mail, MessageCircle, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLocale } from './LocaleProvider';
import { useApp } from './AppContext';
import { ARKAVIA_CONFIG } from '../../config/site';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function Footer() {
  const { locale, t } = useLocale();
  const { navigate, openConsultation } = useApp();
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.arkavia-wordmark-parallax',
          { y: 42 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1.35,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: footerRef }
  );

  const goSection = (id: string) => {
    navigate('/', {}, id);
  };

  return (
    <footer
      ref={footerRef}
      id="bantuan-wa"
      className="relative w-full bg-[#F24810] text-white overflow-x-clip"
    >
      {/* ZONE 1: Blueprint Final CTA (§3.12) */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 pt-16 md:pt-24 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold leading-[1.08] text-balance">
              {t.footer.preTitle}
            </h2>
            <p className="text-sm sm:text-[15px] text-white/90 max-w-xl leading-relaxed">
              {t.footer.preDesc}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {t.footer.topics.map((topic) => (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() => openConsultation(topic.service)}
                  className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white text-white hover:text-[#0B0B0C] border border-white/25 text-xs font-semibold transition-all duration-200 active:scale-[0.96] whitespace-nowrap cursor-pointer"
                >
                  <span>{topic.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.34,1.36,0.64,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <button
              type="button"
              onClick={() => openConsultation()}
              className="group inline-flex items-center gap-2.5 h-12 px-6 rounded-full bg-white text-[#0B0B0C] hover:bg-[#F4F4F6] hover:shadow-xl active:scale-[0.97] text-sm font-bold transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] whitespace-nowrap shadow-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#F24810] transition-transform duration-200 group-hover:scale-110" />
              <span>{t.footer.preCta}</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => goSection('layanan')}
              className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-white/40 bg-transparent hover:bg-white/15 text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              {t.footer.preSecondaryCta}
            </button>
          </div>
        </div>
      </div>

      {/* ZONE 2: Giant 3D-Extruded Edge-to-Edge Wordmark */}
      <div className="w-full overflow-hidden pt-4 pb-1 md:pt-6 md:pb-2 px-2 select-none" aria-hidden="true">
        <p className="arkavia-wordmark-parallax arkavia-3d-wordmark text-center lowercase text-[clamp(4.2rem,20vw,18rem)] leading-[0.8] whitespace-nowrap">
          arkavia
        </p>
      </div>

      {/* ZONE 3: Bottom 4 Columns & Honest Copyright/Disclaimer */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 pt-8 pb-12 border-t border-white/20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white/80">
              Arkavia Digital Solution
            </h3>
            <p className="text-xs leading-relaxed text-white/90">
              {t.footer.brandDesc}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white/80 mb-4">
              {t.footer.colQuick}
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-white/95">
              <li>
                <button type="button" onClick={() => goSection('pilar-layanan')} className="hover:underline cursor-pointer">
                  {t.nav.services}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goSection('layanan')} className="hover:underline cursor-pointer">
                  {t.nav.pricing}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goSection('portofolio')} className="hover:underline cursor-pointer">
                  {t.nav.portfolio}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goSection('cara-kerja')} className="hover:underline cursor-pointer">
                  {t.nav.howItWorks}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/track')} className="hover:underline cursor-pointer">
                  {t.nav.track} (Demo)
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white/80 mb-4">
              {t.footer.colLegal}
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-white/95">
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/syarat-ketentuan')}
                  className="hover:underline cursor-pointer"
                >
                  {t.footer.termsLink}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/kebijakan-privasi')}
                  className="hover:underline cursor-pointer"
                >
                  {t.footer.privacyLink}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate('/kebijakan-refund')}
                  className="hover:underline cursor-pointer"
                >
                  {t.footer.refundLink}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goSection('faq')}
                  className="hover:underline cursor-pointer"
                >
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.08em] text-white/80">
              {t.footer.colContact}
            </h3>
            <div className="space-y-2 text-sm font-medium text-white/95">
              <button
                type="button"
                onClick={() => openConsultation()}
                className="inline-flex items-center gap-2 hover:underline cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{locale === 'id' ? 'Form Konsultasi' : 'Consultation Form'}</span>
              </button>
              <p className="flex items-center gap-2 text-white/85 text-xs break-all">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span>{ARKAVIA_CONFIG.contactEmail}</span>
              </p>
              <p className="text-white/80 text-xs">
                {ARKAVIA_CONFIG.whatsappNumber ? `WA: +${ARKAVIA_CONFIG.whatsappNumber}` : ARKAVIA_CONFIG.whatsappPlaceholder[locale]}
              </p>
              <p className="text-white/80 text-xs">{ARKAVIA_CONFIG.operatingHours[locale]}</p>
            </div>
            <div className="flex items-start gap-2 rounded-xl bg-black/15 p-3 text-[11px] leading-relaxed text-white/90">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{t.footer.contactNote}</span>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/90">
          <p className="font-medium">{t.footer.copyright}</p>
          <p className="inline-flex items-center gap-1.5 font-semibold">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{t.footer.secureBadge}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
