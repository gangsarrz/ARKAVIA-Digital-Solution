'use client';

import React, { useState } from 'react';
import {
  ArrowUpRight,
  Menu,
  Moon,
  ShoppingBag,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArkaviaLogo } from '../ui/ArkaviaLogo';
import { useTheme } from './ThemeProvider';
import { useLocale } from './LocaleProvider';
import { useApp } from './AppContext';
import { useSmoothScroll } from './SmoothScrollProvider';
import type { Theme } from '../../types';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { locale, setLocale, t } = useLocale();
  const { route, navigate, cartCount, setCartOpen, openConsultation } = useApp();
  const { scrollToElement, scrollToTopImmediate } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleNavClick = (sectionId?: string, path: '/' | '/track' = '/') => {
    setMobileOpen(false);
    if (path === '/track') {
      navigate('/track');
      return;
    }
    if (route.path !== '/') {
      navigate('/', {}, sectionId);
    } else if (sectionId) {
      scrollToElement(sectionId, -72);
    } else {
      scrollToTopImmediate();
    }
  };

  const nextThemeCycle = (): Theme => (theme === 'light' ? 'dark' : 'light');

  const ThemeIcon = theme === 'light' ? Sun : Moon;
  const themeLabel = theme === 'light' ? t.nav.themeLight : t.nav.themeDark;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070709]/88 backdrop-blur-md border-b border-white/10 text-[#F4F4F6]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick(undefined, '/');
          }}
          className="text-white hover:opacity-90 active:scale-[0.98] transition-all duration-200 shrink-0"
          aria-label="Arkavia Digital Solution home"
        >
          <ArkaviaLogo />
        </a>

        {/* Center: Clean Primary Navigation Links (desktop) */}
        <nav
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-white/75"
          aria-label="Primary navigation"
        >
          <button
            type="button"
            onClick={() => handleNavClick('pilar-layanan')}
            className="nav-link-glide hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.services}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('layanan')}
            className="nav-link-glide hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.pricing}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('portofolio')}
            className="nav-link-glide hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.portfolio}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('cara-kerja')}
            className="nav-link-glide hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.howItWorks}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('faq')}
            className="nav-link-glide hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.faq}
          </button>
          <button
            type="button"
            onClick={() => handleNavClick(undefined, '/track')}
            className={`nav-link-glide transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
              route.path === '/track' ? 'text-white font-semibold' : 'hover:text-white'
            }`}
          >
            {t.nav.track}
          </button>
        </nav>

        {/* Right: Utilities + CTA */}
        <div className="flex items-center gap-2 shrink-0">
          {/* ID | EN Locale Switcher */}
          <div
            className="hidden sm:inline-flex items-center p-0.5 rounded-full bg-white/10 border border-white/10 text-[11px] font-bold"
            role="group"
            aria-label="Language switcher"
          >
            {(['id', 'en'] as const).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLocale(code)}
                className={`relative px-2.5 py-1 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap uppercase ${
                  locale === code ? 'text-[#0B0B0C]' : 'text-white/70 hover:text-white'
                }`}
                aria-pressed={locale === code}
              >
                {locale === code && (
                  <motion.span
                    layoutId="nav-locale-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{code.toUpperCase()}</span>
              </button>
            ))}
          </div>

          {/* Theme Switcher (Light / Dark only — no system option) */}
          <button
            type="button"
            onClick={() => setTheme(nextThemeCycle())}
            aria-label={`Switch theme (current: ${themeLabel})`}
            title={`Theme: ${themeLabel}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 border border-white/10 text-white transition-all duration-200 cursor-pointer shrink-0 overflow-hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-center"
              >
                <ThemeIcon className="w-4 h-4" />
              </motion.span>
            </AnimatePresence>
          </button>

          {/* Cart Button */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`${t.nav.cart} (${cartCount})`}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 border border-white/10 text-white transition-all duration-200 cursor-pointer shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  data-testid="cart-badge"
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.5, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 22 }}
                  className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] text-[10px] font-bold flex items-center justify-center tabular-nums"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Primary Consultation CTA (desktop) */}
          <button
            type="button"
            onClick={() => openConsultation()}
            className="group hidden md:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white text-[#0B0B0C] hover:bg-[#F4F4F6] active:scale-[0.97] text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer"
          >
            <span>{t.nav.consultWa}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.34,1.36,0.64,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={2.5}
            />
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 text-white transition-all duration-200 cursor-pointer shrink-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={mobileOpen ? 'close' : 'open'}
                initial={{ opacity: 0, rotate: -60, scale: 0.75 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 60, scale: 0.75 }}
                transition={{ duration: 0.16 }}
                className="flex items-center justify-center"
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="h-[2px] w-full bg-[var(--primary)] origin-left pointer-events-none"
      />

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#0B0B0C] border-t border-white/10"
          >
            <div className="px-4 py-5 space-y-4">
              <div className="flex flex-col gap-1">
                {[
                  { label: t.nav.services, section: 'pilar-layanan' },
                  { label: t.nav.pricing, section: 'layanan' },
                  { label: t.nav.portfolio, section: 'portofolio' },
                  { label: t.nav.howItWorks, section: 'cara-kerja' },
                  { label: t.nav.faq, section: 'faq' },
                ].map((item, i) => (
                  <motion.button
                    key={item.section}
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.035, duration: 0.2 }}
                    onClick={() => handleNavClick(item.section)}
                    className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-white/85 hover:text-white hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer"
                  >
                    {item.label}
                  </motion.button>
                ))}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.16, duration: 0.2 }}
                  onClick={() => handleNavClick(undefined, '/track')}
                  className="text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-white hover:bg-white/10 active:scale-[0.98] transition-all cursor-pointer"
                >
                  {t.nav.track} (Demo)
                </motion.button>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center p-0.5 rounded-full bg-white/10 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setLocale('id')}
                    className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                      locale === 'id' ? 'bg-white text-[#0B0B0C]' : 'text-white/70'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale('en')}
                    className={`px-3 py-1 rounded-full cursor-pointer transition-colors ${
                      locale === 'en' ? 'bg-white text-[#0B0B0C]' : 'text-white/70'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <div className="inline-flex items-center gap-1 p-0.5 rounded-full bg-white/10 text-xs">
                  {(['light', 'dark'] as Theme[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTheme(mode)}
                      className={`px-2.5 py-1 rounded-full capitalize cursor-pointer transition-colors ${
                        theme === mode ? 'bg-white text-[#0B0B0C] font-semibold' : 'text-white/70'
                      }`}
                    >
                      {mode === 'light' ? t.nav.themeLight : t.nav.themeDark}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openConsultation();
                }}
                className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] text-sm font-bold active:scale-[0.98] transition-transform cursor-pointer"
              >
                <span>{t.nav.consultWa}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
