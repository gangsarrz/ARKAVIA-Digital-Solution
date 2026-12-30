'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import type { Theme } from '../../types';

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('light');

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem('arkavia-theme');
        if (saved === 'light' || saved === 'dark') {
          setThemeState(saved);
        } else if (saved === 'system') {
          localStorage.setItem('arkavia-theme', 'light');
        }
      } catch {
        // ignore storage errors
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const resolvedTheme: 'light' | 'dark' = theme;

  const setTheme = (next: Theme) => {
    setThemeState(next);
    try {
      localStorage.setItem('arkavia-theme', next);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
