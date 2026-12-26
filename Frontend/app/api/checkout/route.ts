import Safepay from '@sfpy/node-core';

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Request body must be valid JSON.' }, 400);
  }

  if (!isRecord(body) || !isRecord(body.customer)) {
    return json({ error: 'Customer details and payment amount are required.' }, 400);
  }

  const customerInput = body.customer;
  const firstName = typeof customerInput.firstName === 'string' ? customerInput.firstName.trim() : '';
  const lastName = typeof customerInput.lastName === 'string' ? customerInput.lastName.trim() : '';
  const providedEmail = typeof customerInput.email === 'string' ? customerInput.email.trim() : '';
  const email = isValidEmail(providedEmail)
    ? providedEmail
    : process.env.SHOP_CONTACT_EMAIL?.trim() || 'admin@kashmirshawls.pk';
  const phoneNumber = typeof customerInput.phoneNumber === 'string' ? customerInput.phoneNumber.trim() : '';
  const amount = body.amount;
  const currency = typeof body.currency === 'string' ? body.currency.toUpperCase() : 'PKR';

  if (!firstName || !lastName) {
    return json({ error: 'Enter the customer first and last name.' }, 400);
  }
  if (!phoneNumber) {
    return json({ error: 'A customer phone number is required.' }, 400);
  }
  if (phoneNumber.length > 40 || firstName.length > 100 || lastName.length > 100) {
    return json({ error: 'Customer details are too long.' }, 400);
  }
  if (typeof amount !== 'number' || !Number.isSafeInteger(amount) || amount <= 0) {
    return json({ error: 'Amount must be a positive integer in the currency’s lowest denomination.' }, 400);
  }
  if (!/^[A-Z]{3}$/.test(currency)) {
    return json({ error: 'Currency must be a three-letter ISO code.' }, 400);
  }

  const secretKey = process.env.SAFEPAY_SECRET_KEY;
  const merchantApiKey = process.env.SAFEPAY_API_KEY;
  if (!secretKey || !merchantApiKey) {
    return json({ error: 'Checkout is not configured on the server.' }, 500);
  }

  const safepay = new Safepay(secretKey, {
    authType: 'secret',
    host: 'https://sandbox.api.getsafepay.com',
  });

  try {
    const customerResult = await safepay.customers.object.create({
      first_name: firstName,
      last_name: lastName,
      email,
      phone_number: phoneNumber,
      country: 'PK',
      is_guest: true,
    });

    const customerToken = customerResult?.data?.token;
    if (typeof customerToken !== 'string' || !customerToken) {
      return json({ error: 'Payment provider did not return a customer token.' }, 502);
    }

    const setupResult = await safepay.payments.session.setup({
      merchant_api_key: merchantApiKey,
      user: customerToken,
      intent: 'CYBERSOURCE',
      mode: 'payment',
      entry_mode: 'flex',
      currency,
      amount,
      metadata: {
        source: 'hosted',
        ...(typeof body.orderId === 'string' && body.orderId.trim()
          ? { order_id: body.orderId.trim().slice(0, 120) }
          : {}),
      },
    });

    const tracker = setupResult?.data?.tracker;
    const trackerToken = tracker?.token;
    const checkoutSecret = tracker?.checkout_secret;
    if (typeof trackerToken !== 'string' || typeof checkoutSecret !== 'string') {
      return json({ error: 'Payment provider did not return checkout session details.' }, 502);
    }

    const checkoutClient = new Safepay(checkoutSecret, {
      authType: 'checkout_secret',
      host: 'https://sandbox.api.getsafepay.com',
    });
    const passportResult = await checkoutClient.order.passport.create({ tracker: trackerToken });
    const passport = passportResult?.data;
    if (typeof passport?.token !== 'string' || !passport.token) {
      return json({ error: 'Payment provider did not return an authorization token.' }, 502);
    }

    return json({
      authorizationToken: passport.token,
      tokenType: passport.token_type,
      expiresIn: passport.expires_in,
      expiresAt: passport.expires_at,
      customerToken,
      trackerToken,
      session: {
        environment: tracker.environment,
        state: tracker.state,
        intent: tracker.intent,
        mode: tracker.mode,
        entryMode: tracker.entry_mode,
        purchaseTotals: tracker.purchase_totals,
      },
    }, 201);
  } catch {
    return json({ error: 'Could not create the Safepay checkout session.' }, 502);
  }
}
