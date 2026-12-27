import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse } from 'next/server';
import { applyPaidStorefrontOrder } from '@/lib/products-db';

type SafepayEvent = {
  token?: unknown;
  type?: unknown;
  data?: {
    tracker?: unknown;
    amount?: unknown;
    currency?: unknown;
    metadata?: { order_id?: unknown };
  };
};

export async function POST(request: Request) {
  const secret = process.env.SAFEPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: 'Safepay webhook is not configured.' }, { status: 503 });

  const rawBody = await request.text();
  const signature = request.headers.get('x-sfpy-signature');
  if (!signature) return NextResponse.json({ error: 'Missing Safepay signature.' }, { status: 400 });
  const expected = createHmac('sha512', secret).update(rawBody).digest('hex');
  const expectedBuffer = Buffer.from(expected);
  const signatureBuffer = Buffer.from(signature.toLowerCase());
  if (expectedBuffer.length !== signatureBuffer.length || !timingSafeEqual(expectedBuffer, signatureBuffer)) {
    return NextResponse.json({ error: 'Invalid Safepay signature.' }, { status: 400 });
  }

  let event: SafepayEvent;
  try {
    event = JSON.parse(rawBody) as SafepayEvent;
  } catch {
    return NextResponse.json({ error: 'Invalid webhook body.' }, { status: 400 });
  }

  if (event.type !== 'payment.succeeded') return NextResponse.json({ ok: true });
  const orderId = event.data?.metadata?.order_id;
  const eventId = event.token;
  const tracker = event.data?.tracker;
  const amount = event.data?.amount;
  const currency = event.data?.currency;
  if (typeof orderId !== 'string' || typeof eventId !== 'string' || typeof tracker !== 'string' || typeof amount !== 'number' || !Number.isSafeInteger(amount) || typeof currency !== 'string') {
    return NextResponse.json({ error: 'Safepay event is missing order details.' }, { status: 400 });
  }

  try {
    const status = await applyPaidStorefrontOrder({ orderId, eventId, tracker, amountPaisa: amount, currency });
    if (status === 'stock_conflict') console.error('Paid storefront order needs stock review:', orderId);
    return NextResponse.json({ ok: true, status });
  } catch (error) {
    console.error('Failed to apply Safepay payment to inventory:', error);
    return NextResponse.json({ error: 'Could not apply payment to inventory.' }, { status: 500 });
  }
}
