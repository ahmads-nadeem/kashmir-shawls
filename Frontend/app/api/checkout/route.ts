import Safepay from '@sfpy/node-core';

const json = (body: Record<string, unknown>, status = 200) =>
  Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

type InventoryOrderResponse = { orderId?: unknown; amountPaisa?: unknown; error?: unknown };

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'Request body must be valid JSON.' }, 400);
  }

  if (!isRecord(body) || !isRecord(body.customer) || !Array.isArray(body.items)) {
    return json({ error: 'Customer details and cart items are required.' }, 400);
  }

  const customerInput = body.customer;
  const firstName = typeof customerInput.firstName === 'string' ? customerInput.firstName.trim() : '';
  const lastName = typeof customerInput.lastName === 'string' ? customerInput.lastName.trim() : '';
  const providedEmail = typeof customerInput.email === 'string' ? customerInput.email.trim() : '';
  const email = isValidEmail(providedEmail)
    ? providedEmail
    : process.env.SHOP_CONTACT_EMAIL?.trim() || 'admin@kashmirshawls.pk';
  const phoneNumber = typeof customerInput.phoneNumber === 'string' ? customerInput.phoneNumber.trim() : '';
  const currency = typeof body.currency === 'string' ? body.currency.toUpperCase() : 'PKR';

  if (!firstName || !lastName) return json({ error: 'Enter the customer first and last name.' }, 400);
  if (!phoneNumber) return json({ error: 'A customer phone number is required.' }, 400);
  if (phoneNumber.length > 40 || firstName.length > 100 || lastName.length > 100) return json({ error: 'Customer details are too long.' }, 400);
  if (!/^[A-Z]{3}$/.test(currency)) return json({ error: 'Currency must be a three-letter ISO code.' }, 400);

  const secretKey = process.env.SAFEPAY_SECRET_KEY;
  const merchantApiKey = process.env.SAFEPAY_API_KEY;
  const dashboardUrl = process.env.DASHBOARD_API_URL?.replace(/\/+$/, '');
  const inventorySecret = process.env.INVENTORY_API_SECRET;
  if (!secretKey || !merchantApiKey) return json({ error: 'Checkout is not configured on the server.' }, 500);
  if (!dashboardUrl || !inventorySecret) return json({ error: 'Inventory checkout is not configured on the server.' }, 500);

  try {
    const orderResponse = await fetch(`${dashboardUrl}/api/internal/storefront-orders`, {
      method: 'POST',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', 'x-inventory-api-secret': inventorySecret },
      body: JSON.stringify({ items: body.items }),
    });
    const order = await orderResponse.json() as InventoryOrderResponse;
    if (!orderResponse.ok || typeof order.orderId !== 'string' || typeof order.amountPaisa !== 'number' || !Number.isSafeInteger(order.amountPaisa) || order.amountPaisa < 1) {
      return json({ error: typeof order.error === 'string' ? order.error : 'Could not validate product stock for this order.' }, orderResponse.status === 409 ? 409 : 502);
    }

    const safepay = new Safepay(secretKey, {
      authType: 'secret',
      host: 'https://sandbox.api.getsafepay.com',
    });
    const customerResult = await safepay.customers.object.create({
      first_name: firstName,
      last_name: lastName,
      email,
      phone_number: phoneNumber,
      country: 'PK',
      is_guest: true,
    });
    const customerToken = customerResult?.data?.token;
    if (typeof customerToken !== 'string' || !customerToken) return json({ error: 'Payment provider did not return a customer token.' }, 502);

    const setupResult = await safepay.payments.session.setup({
      merchant_api_key: merchantApiKey,
      user: customerToken,
      intent: 'CYBERSOURCE',
      mode: 'payment',
      entry_mode: 'flex',
      currency,
      amount: order.amountPaisa,
      metadata: { source: 'hosted', order_id: order.orderId },
    });
    const tracker = setupResult?.data?.tracker;
    const trackerToken = tracker?.token;
    const checkoutSecret = tracker?.checkout_secret;
    if (typeof trackerToken !== 'string' || !trackerToken || typeof checkoutSecret !== 'string' || !checkoutSecret) {
      return json({ error: 'Payment provider did not return checkout session details.' }, 502);
    }

    const checkoutClient = new Safepay(checkoutSecret, {
      authType: 'checkout_secret',
      host: 'https://sandbox.api.getsafepay.com',
    });
    const passportResult = await checkoutClient.order.passport.create({ tracker: trackerToken });
    const passport = passportResult?.data;
    if (typeof passport?.token !== 'string' || !passport.token) return json({ error: 'Payment provider did not return an authorization token.' }, 502);

    return json({
      authorizationToken: passport.token,
      tokenType: passport.token_type,
      expiresIn: passport.expires_in,
      expiresAt: passport.expires_at,
      customerToken,
      trackerToken,
      orderId: order.orderId,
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
    return json({ error: 'Could not start the stock-checked Safepay checkout.' }, 502);
  }
}
