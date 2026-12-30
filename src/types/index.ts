export type Locale = 'id' | 'en';
export type Theme = 'light' | 'dark';

export type ProductCategory = 'bundling' | 'web' | 'smm' | 'addon';

export interface LocalizedText {
  id: string;
  en: string;
}

export interface Product {
  sku: string;
  category: ProductCategory;
  name: LocalizedText;
  stageLabel?: LocalizedText;
  shortTagline: LocalizedText;
  idealFor?: LocalizedText;
  badge?: LocalizedText;
  popular?: boolean;
  normalPrice?: number;
  price: number;
  price3Months?: number;
  saveAmount?: number;
  allowsDp: boolean;
  dpAmount?: number;
  billingCycle: 'one_time' | 'monthly' | 'bundle_first_month';
  renewalNote?: LocalizedText;
  estimatedDays?: LocalizedText;
  revisions?: LocalizedText;
  warranty?: LocalizedText;
  features: {
    id: string[];
    en: string[];
  };
  exclusions?: {
    id: string[];
    en: string[];
  };
  thirdPartyNotes?: LocalizedText;
  availability?: 'available' | 'consultation';
  priceLabel?: LocalizedText;
}

export interface CartItem {
  sku: string;
  quantity: number;
  smmPeriod: 1 | 3; // Only applicable for category === 'smm'
}

export type PaymentStatus = 'PAID' | 'DP_PAID' | 'PENDING' | 'FAILED' | 'EXPIRED';
export type PaymentMethod = 'QRIS' | 'VA_BCA' | 'VA_BRI' | 'VA_BNI' | 'VA_MANDIRI' | 'GOPAY' | 'OVO' | 'DANA';

export interface OrderBrief {
  fullName: string;
  brandName: string;
  whatsapp: string;
  email: string;
  socialHandle?: string;
  city?: string;
  // Website fields
  businessSector?: string;
  websiteGoal?: string;
  productCount?: string;
  colorTones?: string[];
  referenceUrl?: string;
  desiredDomain?: string;
  // SMM fields
  targetPlatforms?: string[];
  contentGoal?: string;
  targetAudience?: string;
  captionTone?: string;
  // Assets
  driveUrl?: string;
  uploadedFiles?: { name: string; size: number; type: string; storagePath?: string }[];
  notes?: string;
}

export interface TrackingLog {
  id: string;
  timestamp: string;
  stepNumber: number;
  title: LocalizedText;
  description: LocalizedText;
  deliverableUrl?: string;
}

export interface OrderItemSnapshot {
  sku: string;
  name: LocalizedText;
  category: ProductCategory;
  unitPrice: number;
  quantity: number;
  smmPeriod: 1 | 3;
  lineTotal: number;
}

export interface Order {
  orderCode: string;
  createdAt: string;
  expiresAt?: string;
  locale: Locale;
  paymentScheme: 'dp50' | 'full';
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  items: OrderItemSnapshot[];
  subtotal: number;
  couponCode?: string | null;
  discountAmount: number;
  totalAmount: number;
  amountPaid: number;
  remainingBalance: number;
  brief: OrderBrief;
  trackFlowType: 'web_bundling' | 'smm';
  currentStep: number; // 1 to 6
  logs: TrackingLog[];
  stagingUrl?: string;
}

export interface PortfolioItem {
  id: string;
  category: 'bundling' | 'web' | 'smm';
  featured?: boolean;
  statusType: 'concept' | 'self-initiated' | 'client';
  title: LocalizedText;
  clientType: LocalizedText;
  servicesLabel: LocalizedText;
  summary: LocalizedText;
  clientContext: LocalizedText;
  challenge: LocalizedText;
  goals: { id: string[]; en: string[] };
  strategy: LocalizedText;
  visualDirection: { id: string[]; en: string[] };
  solution: LocalizedText;
  deliverables: { id: string[]; en: string[] };
  metricsNote: LocalizedText;
  previewTheme: 'vermilion' | 'obsidian' | 'slate' | 'cream';
  demoLabel: LocalizedText;
  skuRef: string;
  consultServiceValue: string;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export type AppRoute =
  | '/'
  | '/checkout'
  | '/payment/status'
  | '/track'
  | '/syarat-ketentuan'
  | '/kebijakan-privasi'
  | '/kebijakan-refund';
