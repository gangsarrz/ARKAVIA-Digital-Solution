'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { DICT } from '../../data/translations';
import type { Locale } from '../../types';

type Dictionary = (typeof DICT)[Locale];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('id');

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem('arkavia-locale') as Locale | null;
        if (saved === 'id' || saved === 'en') {
          setLocaleState(saved);
          document.documentElement.lang = saved;
        }
      } catch {
        // ignore
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('arkavia-locale', next);
    } catch {
      // ignore
    }
  };

  return (
    <LocaleContext.Provider
      value={{
        locale,
        setLocale,
        t: DICT[locale] as Dictionary,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used inside LocaleProvider');
  return ctx;
}
