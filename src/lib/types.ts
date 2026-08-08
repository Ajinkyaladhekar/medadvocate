export interface User {
  id: string;
  email: string;
  full_name?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export interface Claim {
  id: string;
  user_id: string;
  file_url?: string;
  ocr_text?: string;
  denial_code?: string;
  ocr_confidence?: number;
  status: ClaimStatus;
  tier?: 1 | 2;
  appeal_pdf_url?: string;
  lob_tracking_id?: string;
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  created_at: string;
  updated_at: string;
}

export type ClaimStatus =
  | 'processing'
  | 'ocr_complete'
  | 'payment_pending'
  | 'pdf_generated'
  | 'mailed_usps'
  | 'failed'
  | 'low_confidence';

export interface Transaction {
  id: string;
  user_id: string;
  claim_id: string;
  razorpay_order_id: string;
  razorpay_payment_id?: string;
  razorpay_signature?: string;
  amount: number;
  currency: string;
  status: 'created' | 'captured' | 'failed' | 'refunded';
  tier: 1 | 2;
  created_at: string;
  updated_at: string;
}

export interface OCRResult {
  text: string;
  confidence: number;
  denial_code?: string;
}

export interface PricingTier {
  id: 1 | 2;
  name: string;
  price: number;
  priceInCents: number;
  description: string;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 1,
    name: 'Download Legal PDF Appeal',
    price: 29,
    priceInCents: 2900,
    description: 'Get a professionally drafted legal appeal letter as a downloadable PDF.',
    features: [
      'AI-drafted appeal letter',
      'Legal compliance review',
      'Instant PDF download',
      'Denial code analysis',
    ],
  },
  {
    id: 2,
    name: 'Done For You: USPS Certified Mailing',
    price: 89,
    priceInCents: 8900,
    description: 'We handle everything — from drafting to mailing via USPS Certified Mail.',
    features: [
      'Everything in Tier 1',
      'USPS Certified Mailing',
      'Delivery tracking',
      'Return receipt confirmation',
      'Priority processing',
    ],
  },
];
