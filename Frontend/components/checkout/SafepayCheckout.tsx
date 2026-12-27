'use client';

import { Suspense, useRef, useState } from 'react';
import { CardCapture, Environment, type CardCaptureProps } from '@sfpy/atoms';

type CheckoutCustomer = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
};

type CheckoutLine = { productId: string; variantName: string | null; quantity: number };

type CheckoutResponse = {
  authorizationToken?: string;
  trackerToken?: string;
  error?: string;
};

type SafepayCheckoutProps = {
  customer: CheckoutCustomer;
  items: CheckoutLine[];
  /** Integer amount in the currency's smallest denomination (e.g. paisa for PKR). */
  amount: number;
  currency?: string;
  orderId?: string;
  disabled?: boolean;
};

export default function SafepayCheckout({
  customer,
  items,
  amount,
  currency = 'PKR',
  orderId,
  disabled = false,
}: SafepayCheckoutProps) {
  const cardRef = useRef<CardCaptureProps['imperativeRef']['current']>(null);
  const [checkout, setCheckout] = useState<{ authorizationToken: string; trackerToken: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function startCheckout() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer, items, amount, currency, orderId }),
      });
      const result = (await response.json()) as CheckoutResponse;

      if (!response.ok || !result.authorizationToken || !result.trackerToken) {
        throw new Error(result.error || 'Could not start checkout. Please try again.');
      }

      setCheckout({
        authorizationToken: result.authorizationToken,
        trackerToken: result.trackerToken,
      });
    } catch (checkoutError) {
      setError(checkoutError instanceof Error ? checkoutError.message : 'Could not start checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
      <h2 className="font-display text-2xl font-semibold">Secure checkout</h2>

      {checkout ? (
        <div className="mt-5 space-y-5">
          <Suspense fallback={<p className="text-sm text-muted-foreground">Loading secure payment form…</p>}>
            <CardCapture
              environment={Environment.Sandbox}
              authToken={checkout.authorizationToken}
              tracker={checkout.trackerToken}
              validationEvent="submit"
              inputStyle={{ fontFamily: 'Arial, Helvetica, sans-serif', fontSize: '16px', color: '#492027' }}
              imperativeRef={cardRef}
              onError={setError}
            />
          </Suspense>
          <button
            type="button"
            onClick={() => cardRef.current?.submit()}
            className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Continue to payment
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={loading || disabled}
          onClick={startCheckout}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? 'Preparing secure checkout…' : 'Start checkout'}
        </button>
      )}

      {error && <p role="alert" className="mt-4 text-sm text-primary">{error}</p>}
    </section>
  );
}
