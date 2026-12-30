'use client';

import React, { useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import { Toaster } from 'sonner';
import { ThemeProvider } from './ThemeProvider';
import { LocaleProvider } from './LocaleProvider';
import { AppProvider, useApp } from './AppContext';
import { SmoothScrollProvider, useSmoothScroll } from './SmoothScrollProvider';
import { Navbar } from './Navbar';
import { CartDrawer } from './CartDrawer';
import { Footer } from './Footer';
import { ConsultationModal } from '../ui/ConsultationModal';

function AppShell({ children }: { children: React.ReactNode }) {
  const { route, cartOpen, consultOpen } = useApp();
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

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <ConsultationModal />
      <Toaster position="bottom-right" richColors closeButton />
    </div>
  );
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleProvider>
          <AppProvider>
            <SmoothScrollProvider>
              <AppShell>{children}</AppShell>
            </SmoothScrollProvider>
          </AppProvider>
        </LocaleProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
