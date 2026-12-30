'use client';

import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ThemeProvider } from './components/layout/ThemeProvider';
import { LocaleProvider } from './components/layout/LocaleProvider';
import { AppProvider, useApp } from './components/layout/AppContext';
import { SmoothScrollProvider, useSmoothScroll } from './components/layout/SmoothScrollProvider';
import { Navbar } from './components/layout/Navbar';
import { CartDrawer } from './components/layout/CartDrawer';
import { Footer } from './components/layout/Footer';
import { ToastBanner } from './components/ui/Primitives';
import { ConsultationModal } from './components/ui/ConsultationModal';
import HomePage from './views/Home';
import CheckoutPage from './views/Checkout';
import PaymentStatusPage from './views/PaymentStatus';
import TrackPage from './views/Track';
import LegalTermsPage from './views/LegalTerms';
import LegalPrivacyPage from './views/LegalPrivacy';
import LegalRefundPage from './views/LegalRefund';

const PAGE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function AppShell() {
  const { route, cartOpen, consultOpen, toastMessage, dismissToast } = useApp();
  const { pause, resume, scrollToTopImmediate } = useSmoothScroll();

  useEffect(() => {
    if (cartOpen || consultOpen) {
      pause();
    } else {
      resume();
    }
  }, [cartOpen, consultOpen, pause, resume]);

  useEffect(() => {
    if (!route.query.section) {
      scrollToTopImmediate();
    }
    const id = window.requestAnimationFrame(() => {
      try {
        ScrollTrigger.refresh();
      } catch {
        // ignore if SSR
      }
    });
    return () => window.cancelAnimationFrame(id);
  }, [route.path, route.query.section, scrollToTopImmediate]);

  const pageKey =
    route.path === '/track'
      ? `track-${route.query.order || 'default'}`
      : route.path === '/payment/status'
      ? `status-${route.query.order || 'default'}`
      : route.path;

  const renderPage = () => {
    switch (route.path) {
      case '/checkout':
        return <CheckoutPage />;
      case '/payment/status':
        return <PaymentStatusPage />;
      case '/track':
        return <TrackPage key={route.query.order || 'track'} />;
      case '/syarat-ketentuan':
        return <LegalTermsPage />;
      case '/kebijakan-privasi':
        return <LegalPrivacyPage />;
      case '/kebijakan-refund':
        return <LegalRefundPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pageKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: PAGE_EASE }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <CartDrawer />
      <ConsultationModal />
      <ToastBanner message={toastMessage} onDismiss={dismissToast} drawerOpen={cartOpen} />
    </div>
  );
}

export default function ArkaviaApp() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleProvider>
          <AppProvider>
            <SmoothScrollProvider>
              <AppShell />
            </SmoothScrollProvider>
          </AppProvider>
        </LocaleProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
