'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SEED_ORDERS } from '../../data/seedOrders';
import { PRODUCTS, getProductBySku } from '../../data/products';
import type { AppRoute, CartItem, Order } from '../../types';
import { BUNDLE_PAIR_RULES, mergeBundleInCart } from '../../utils/logic';

interface RouteState {
  path: AppRoute;
  query: Record<string, string>;
}

interface AppContextValue {
  route: RouteState;
  navigate: (path: AppRoute, query?: Record<string, string>, scrollHash?: string) => void;
  cart: CartItem[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  consultOpen: boolean;
  consultService: string | undefined;
  openConsultation: (service?: string) => void;
  closeConsultation: () => void;
  addToCart: (sku: string, smmPeriod?: 1 | 3) => void;
  removeFromCart: (sku: string) => void;
  updateSmmPeriod: (sku: string, period: 1 | 3) => void;
  applyBundleMerge: (ruleIndex: number) => void;
  toggleCarePass: () => void;
  clearCart: () => void;
  orders: Order[];
  saveOrder: (order: Order) => void;
  settleOrderBalance: (orderCode: string) => Order | null;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  dismissToast: () => void;
}

const VALID_PATHS: AppRoute[] = [
  '/',
  '/checkout',
  '/payment/status',
  '/track',
  '/syarat-ketentuan',
  '/kebijakan-privasi',
  '/kebijakan-refund',
];

function parseHash(): RouteState {
  if (typeof window === 'undefined') return { path: '/', query: {} };
  const rawHash = window.location.hash.replace(/^#/, '');
  if (!rawHash || rawHash.startsWith('section-')) return { path: '/', query: {} };
  const [pathPart, queryPart] = rawHash.split('?');
  const path = (VALID_PATHS.includes(pathPart as AppRoute) ? pathPart : '/') as AppRoute;
  const query: Record<string, string> = {};
  if (queryPart) {
    const params = new URLSearchParams(queryPart);
    params.forEach((v, k) => {
      query[k] = v;
    });
  }
  return { path, query };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>({ path: '/', query: {} });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultService, setConsultService] = useState<string | undefined>(undefined);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  const openConsultation = useCallback((service?: string) => {
    setConsultService(service);
    setConsultOpen(true);
  }, []);

  const closeConsultation = useCallback(() => {
    setConsultOpen(false);
  }, []);

  // Hydrate route, cart, orders from localStorage & hash
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setRoute(parseHash());
      try {
        const savedCart = localStorage.getItem('arkavia-cart');
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const savedOrders = localStorage.getItem('arkavia-orders');
        if (savedOrders) {
          const parsed = JSON.parse(savedOrders);
          if (Array.isArray(parsed) && parsed.length > 0) {
            const existingCodes = new Set(parsed.map((o: Order) => o.orderCode));
            const merged = [
              ...parsed,
              ...SEED_ORDERS.filter((so) => !existingCodes.has(so.orderCode)),
            ];
            setOrders(merged);
          }
        }
      } catch {
        // ignore invalid JSON
      }
      setHydrated(true);
    });

    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('arkavia-cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem('arkavia-orders', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders, hydrated]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback(
    (path: AppRoute, query: Record<string, string> = {}, scrollHash?: string) => {
      const qs = new URLSearchParams(query).toString();
      const targetHash = qs ? `#${path}?${qs}` : `#${path}`;
      if (typeof window !== 'undefined') {
        window.history.pushState(null, '', path === '/' && !qs ? '#/' : targetHash);
      }
      setRoute({ path, query });
      if (scrollHash) {
        window.setTimeout(() => {
          const el = document.getElementById(scrollHash);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    []
  );

  const addToCart = useCallback(
    (sku: string, smmPeriod: 1 | 3 = 1) => {
      const product = getProductBySku(sku);
      if (!product) return;
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.sku === sku);
        if (idx >= 0) {
          const updated = [...prev];
          if (product.category === 'smm') {
            updated[idx] = { ...updated[idx], smmPeriod };
          } else {
            updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
          }
          return updated;
        }
        return [...prev, { sku, quantity: 1, smmPeriod }];
      });
    },
    []
  );

  const removeFromCart = useCallback((sku: string) => {
    setCart((prev) => prev.filter((i) => i.sku !== sku));
  }, []);

  const updateSmmPeriod = useCallback((sku: string, period: 1 | 3) => {
    setCart((prev) => prev.map((i) => (i.sku === sku ? { ...i, smmPeriod: period } : i)));
  }, []);

  const applyBundleMerge = useCallback((ruleIndex: number) => {
    const rule = BUNDLE_PAIR_RULES[ruleIndex];
    if (!rule) return;
    setCart((prev) => mergeBundleInCart(prev, rule));
  }, []);

  const toggleCarePass = useCallback(() => {
    setCart((prev) => {
      const exists = prev.some((i) => i.sku === 'ADD-CARE1');
      if (exists) return prev.filter((i) => i.sku !== 'ADD-CARE1');
      return [...prev, { sku: 'ADD-CARE1', quantity: 1, smmPeriod: 1 }];
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const saveOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev.filter((o) => o.orderCode !== order.orderCode)]);
  }, []);

  const settleOrderBalance = useCallback((orderCode: string): Order | null => {
    let updatedOrder: Order | null = null;
    setOrders((prev) =>
      prev.map((order) => {
        if (order.orderCode !== orderCode) return order;
        const settledNow = order.remainingBalance;
        const nowStr = new Date().toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        updatedOrder = {
          ...order,
          paymentStatus: 'PAID',
          amountPaid: order.totalAmount,
          remainingBalance: 0,
          currentStep: Math.max(order.currentStep, 5),
          logs: [
            ...order.logs,
            {
              id: `log-settle-${Date.now()}`,
              timestamp: `${nowStr} WIB`,
              stepNumber: 5,
              title: {
                id: 'Pelunasan 50% Terverifikasi (LUNAS)',
                en: '50% Balance Settled (PAID)',
              },
              description: {
                id: `Pelunasan sebesar Rp${settledNow.toLocaleString('id-ID')} berhasil diverifikasi. Proyek dilanjutkan ke tahap Go-Live & Serah Terima.`,
                en: `Balance payment of IDR ${settledNow.toLocaleString('en-US')} verified. Project advancing to Go-Live & Handoff.`,
              },
            },
          ],
        };
        return updatedOrder;
      })
    );
    return updatedOrder;
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        route,
        navigate,
        cart,
        cartCount,
        cartOpen,
        setCartOpen,
        consultOpen,
        consultService,
        openConsultation,
        closeConsultation,
        addToCart,
        removeFromCart,
        updateSmmPeriod,
        applyBundleMerge,
        toggleCarePass,
        clearCart,
        orders,
        saveOrder,
        settleOrderBalance,
        toastMessage,
        showToast,
        dismissToast: () => setToastMessage(null),
      }}
    >
      {children}
      {/* Keep catalog reference active */}
      <span className="sr-only" data-catalog-count={PRODUCTS.length} />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
