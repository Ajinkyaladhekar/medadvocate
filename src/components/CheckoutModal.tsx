'use client';

import { useState } from 'react';
import Link from 'next/link';
import { X, Check, Loader2, Shield, Truck } from 'lucide-react';
import { PRICING_TIERS, type PricingTier } from '@/lib/types';

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: { email?: string; contact?: string };
  theme: { color: string };
  handler: (response: RazorpayResponse) => void;
  modal: { ondismiss: () => void };
}

interface RazorpayInstance {
  open: () => void;
}

interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  claimId: string;
  userEmail?: string;
  userPhone?: string;
  onPaymentSuccess: (tier: number) => void;
}

export function CheckoutModal({
  isOpen,
  onClose,
  claimId,
  userEmail,
  userPhone,
  onPaymentSuccess,
}: CheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [selectedTier, setSelectedTier] = useState<number | null>(null);
  const [consentChecked, setConsentChecked] = useState(false);

  if (!isOpen) return null;

  const handlePayment = async (tier: PricingTier) => {
    setLoading(true);
    setSelectedTier(tier.id);

    try {
      // Create Razorpay order
      const orderRes = await fetch('/api/razorpay/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          claimId,
          tier: tier.id,
          amount: tier.priceInCents,
        }),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok) {
        throw new Error(orderData.error || 'Failed to create order');
      }

      // Open Razorpay checkout
      const options: RazorpayOptions = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'MedAdvocate',
        description: tier.name,
        order_id: orderData.orderId,
        prefill: {
          email: userEmail,
          contact: userPhone,
        },
        theme: { color: '#059669' },
        handler: function (response: RazorpayResponse) {
          // Payment successful
          onPaymentSuccess(tier.id);
          onClose();
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            setSelectedTier(null);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error('Payment error:', err);
      setLoading(false);
      setSelectedTier(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-3xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-navy-400 hover:text-navy-700 transition-colors"
          aria-label="Close"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Header */}
        <div className="p-8 pb-4 text-center">
          <h2 className="text-2xl font-bold text-navy-900">Choose Your Plan</h2>
          <p className="text-navy-500 mt-2">
            Select how you&apos;d like to fight your denial
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="p-8 pt-4 grid md:grid-cols-2 gap-6">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`
                relative rounded-xl border-2 p-6 transition-all duration-200
                ${tier.id === 2
                  ? 'border-emerald-500 shadow-lg shadow-emerald-100'
                  : 'border-navy-200 hover:border-navy-300'
                }
              `}
            >
              {tier.id === 2 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              <div className="text-center mb-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-navy-100 flex items-center justify-center mb-3">
                  {tier.id === 1 ? (
                    <Shield className="h-6 w-6 text-navy-700" />
                  ) : (
                    <Truck className="h-6 w-6 text-emerald-600" />
                  )}
                </div>
                <h3 className="font-bold text-navy-900">{tier.name}</h3>
                <div className="mt-2">
                  <span className="text-3xl font-bold text-navy-900">${tier.price}</span>
                </div>
                <p className="text-sm text-navy-500 mt-2">{tier.description}</p>
              </div>

              <ul className="space-y-2 mb-6">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center space-x-2 text-sm">
                    <Check className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-navy-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => handlePayment(tier)}
                disabled={loading || !consentChecked}
                className={`
                  w-full py-3 rounded-lg font-semibold transition-all duration-200
                  ${tier.id === 2
                    ? 'btn-primary'
                    : 'btn-secondary'
                  }
                  ${loading && selectedTier === tier.id ? 'opacity-75' : ''}
                  ${!consentChecked ? 'opacity-50 cursor-not-allowed' : ''}
                  disabled:cursor-not-allowed
                `}
              >
                {loading && selectedTier === tier.id ? (
                  <span className="flex items-center justify-center space-x-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Processing...</span>
                  </span>
                ) : (
                  `Pay $${tier.price}`
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Mandatory Consent Checkbox */}
        <div className="px-8 pb-4">
          <label className="flex items-start space-x-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-0.5 h-5 w-5 rounded border-navy-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer flex-shrink-0"
            />
            <span className="text-sm text-navy-700 leading-relaxed">
              I have read and agree to the{' '}
              <Link href="/terms" target="_blank" className="text-emerald-600 hover:text-emerald-700 underline font-medium">
                Terms of Service
              </Link>{' '}
              and acknowledge that MedAdvocate is an AI software tool, not a law firm.
            </span>
          </label>
        </div>

        {/* Trust badges */}
        <div className="px-8 pb-8 text-center">
          <div className="flex items-center justify-center space-x-6 text-xs text-navy-400">
            <span className="flex items-center space-x-1">
              <Shield className="h-3 w-3" />
              <span>256-bit SSL Encrypted</span>
            </span>
            <span>|</span>
            <span>HIPAA Compliant</span>
            <span>|</span>
            <span>Money-back Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}
