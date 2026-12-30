'use client';

import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ----------------------------------------------------------------------------
   Button & Signature Pill CTA
   ---------------------------------------------------------------------------- */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      'bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--primary-hover)] hover:shadow-[0_10px_24px_-8px_rgba(242,72,16,0.45)]',
    secondary:
      'bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:opacity-92 hover:shadow-md',
    outline:
      'border border-[var(--border)] bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)] hover:border-[var(--foreground)]/25',
    ghost:
      'bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]',
    white:
      'bg-white text-[#0B0B0C] hover:bg-[#F4F4F6] hover:shadow-md',
  };
  const sizes = {
    sm: 'h-9 px-4 text-xs',
    md: 'h-11 px-5 text-sm',
    lg: 'h-12 px-7 text-sm',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap shrink-0 transition-[background-color,color,border-color,box-shadow,opacity,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function PillCtaButton({
  label,
  onClick,
  href,
  target,
  rel,
  variant = 'primary',
  className,
}: {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  variant?: 'primary' | 'white';
  className?: string;
}) {
  const bg =
    variant === 'white'
      ? 'bg-white text-[#0B0B0C]'
      : 'bg-[var(--primary)] text-[var(--primary-foreground)]';
  const circleBg =
    variant === 'white'
      ? 'bg-white text-[#0B0B0C]'
      : 'bg-[var(--primary)] text-[var(--primary-foreground)]';

  const content = (
    <>
      <span
        className={cn(
          'inline-flex items-center justify-center h-11 px-6 rounded-full text-xs md:text-[13px] font-bold tracking-[0.03em] whitespace-nowrap transition-[opacity,box-shadow] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-95 group-hover:shadow-[0_12px_28px_-10px_rgba(242,72,16,0.45)]',
          bg
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          'pill-cta-circle inline-flex items-center justify-center w-11 h-11 rounded-full shrink-0',
          circleBg
        )}
      >
        <ArrowUpRight className="w-4 h-4 pill-cta-arrow" strokeWidth={2.4} />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={cn(
          'pill-cta-group group inline-flex items-center gap-1.5 cursor-pointer shrink-0',
          className
        )}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'pill-cta-group group inline-flex items-center gap-1.5 cursor-pointer shrink-0',
        className
      )}
    >
      {content}
    </button>
  );
}

/* ----------------------------------------------------------------------------
   Card & Badge
   ---------------------------------------------------------------------------- */
export function Card({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-3xl bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] transition-[border-color,box-shadow,background-color] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)]',
        className
      )}
      {...props}
    />
  );
}

export function StatusBadge({
  tone = 'neutral',
  className,
  children,
}: {
  tone?: 'success' | 'warning' | 'danger' | 'primary' | 'neutral';
  className?: string;
  children: React.ReactNode;
}) {
  const styles = {
    success: 'bg-[var(--status-success-bg)] text-[var(--status-success)]',
    warning: 'bg-[var(--status-warning-bg)] text-[var(--status-warning)]',
    danger: 'bg-[var(--status-danger-bg)] text-[var(--status-danger)]',
    primary: 'bg-[var(--primary)] text-[var(--primary-foreground)]',
    neutral: 'bg-[var(--muted)] text-[var(--foreground)]',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200',
        styles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------------------
   Form Inputs
   ---------------------------------------------------------------------------- */
export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    className={cn(
      'w-full h-11 px-4 rounded-xl bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-[border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:border-[var(--primary)] focus:shadow-[0_0_0_3px_rgba(242,72,16,0.14)] focus:outline-none',
      className
    )}
    {...props}
  />
));
Input.displayName = 'Input';

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      'w-full min-h-[96px] p-4 rounded-xl bg-[var(--card)] border border-[var(--border)] text-sm text-[var(--foreground)] placeholder:text-[var(--muted-foreground)] transition-[border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] focus:border-[var(--primary)] focus:shadow-[0_0_0_3px_rgba(242,72,16,0.14)] focus:outline-none resize-y',
      className
    )}
    {...props}
  />
));
Textarea.displayName = 'Textarea';

export function Label({
  className,
  ...props
}: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        'block text-xs font-semibold text-[var(--foreground)] mb-1.5',
        className
      )}
      {...props}
    />
  );
}

/* ----------------------------------------------------------------------------
   Dialog & Sheet (smooth AnimatePresence modals & slide-over drawers)
   ---------------------------------------------------------------------------- */
export function Dialog({
  open,
  onClose,
  title,
  maxWidth = 'max-w-2xl',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Dialog'}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            data-lenis-prevent
            className={cn(
              'relative z-10 flex flex-col w-full max-h-[90vh] overflow-hidden rounded-2xl bg-[var(--card)] border border-[var(--border)] shadow-2xl text-[var(--foreground)]',
              maxWidth
            )}
          >
            <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 shrink-0 border-b border-[var(--border)]/60">
              {title ? (
                <h3 className="font-display text-lg md:text-xl font-bold uppercase tracking-tight">
                  {title}
                </h3>
              ) : (
                <span />
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--muted)] text-[var(--foreground)] hover:opacity-80 active:scale-90 transition-all duration-150 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div data-lenis-prevent className="flex-1 overflow-y-auto ark-scroll px-6 py-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34, mass: 0.9 }}
            className="relative z-10 flex flex-col w-full max-w-md h-full bg-[var(--card)] border-l border-[var(--border)] text-[var(--foreground)] shadow-2xl will-change-transform"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border)]">
              <h2 className="font-display text-base font-bold uppercase tracking-tight">
                {title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close drawer"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[var(--muted)] text-[var(--foreground)] hover:opacity-80 active:scale-90 transition-all duration-150 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div data-lenis-prevent className="flex-1 overflow-y-auto ark-scroll">{children}</div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ----------------------------------------------------------------------------
   Tabs (supports sliding active indicator via layoutId)
   ---------------------------------------------------------------------------- */
export function TabsList({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[var(--muted)] border border-[var(--border)]',
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabTrigger({
  active,
  onClick,
  children,
  className,
  layoutId,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
  layoutId?: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        'relative px-4 py-2 rounded-xl text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer active:scale-[0.97]',
        active
          ? 'text-[var(--foreground)]'
          : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]',
        !layoutId &&
          (active
            ? 'bg-[var(--card)] shadow-sm border border-[var(--border)]'
            : 'border border-transparent'),
        className
      )}
    >
      {layoutId && active && (
        <motion.span
          layoutId={layoutId}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="absolute inset-0 rounded-xl bg-[var(--card)] shadow-sm border border-[var(--border)] -z-0"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

/* ----------------------------------------------------------------------------
   Toast notification banner (smooth AnimatePresence spring slide-in)
   ---------------------------------------------------------------------------- */
export function ToastBanner({
  message,
  onDismiss,
  drawerOpen = false,
}: {
  message: string | null;
  onDismiss: () => void;
  drawerOpen?: boolean;
}) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          className={cn(
            'fixed left-4 right-4 sm:right-auto sm:left-5 z-[60] flex items-center justify-between gap-3 sm:max-w-sm px-5 py-3.5 rounded-2xl bg-[#0B0B0C] dark:bg-[#F4F4F6] text-[#F4F4F6] dark:text-[#0B0B0C] border border-white/10 dark:border-black/10 shadow-2xl text-sm font-medium will-change-transform',
            drawerOpen ? 'bottom-[136px] sm:bottom-5' : 'bottom-5'
          )}
        >
          <span>{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="opacity-70 hover:opacity-100 active:scale-90 transition-all cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
