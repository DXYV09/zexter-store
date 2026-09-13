const express = require('express');
const path = require('path');
const Stripe = require('stripe');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;
const publicUrl = process.env.PUBLIC_URL || `http://localhost:${port}`;

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;

app.use(express.json({ limit: '1mb' }));
app.use(express.static(__dirname));

function buildCheckoutItems(items) {
  return items.map((item) => ({
    price_data: {
      currency: 'usd',
      product_data: {
        name: item.name,
        images: item.image ? [item.image] : [],
      },
      unit_amount: Math.round(Number(item.price) * 100),
    },
    quantity: Number(item.quantity) || 1,
  }));
}

app.get('/health', (_req, res) => {
  res.json({ ok: true, stripeConfigured: Boolean(stripe) });
});

app.post('/api/create-checkout-session', async (req, res) => {
  const { items = [] } = req.body || {};

  if (!Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: 'Your bag is empty.' });
  }

  if (!stripe) {
    return res.status(500).json({ error: 'Stripe is not configured yet. Add STRIPE_SECRET_KEY to your environment.' });
  }

  const subtotal = items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 1), 0);
  const shipping = subtotal > 0 && subtotal < 120 ? 14 : 0;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: buildCheckoutItems(items),
      shipping_options:
        shipping > 0
          ? [
              {
                shipping_rate_data: {
                  type: 'fixed_amount',
                  fixed_amount: {
                    amount: Math.round(shipping * 100),
                    currency: 'usd',
                  },
                  display_name: 'Standard shipping',
                },
              },
            ]
          : [],
      success_url: `${publicUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${publicUrl}/cancel`,
      metadata: {
        subtotal: String(subtotal),
        shipping: String(shipping),
      },
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout error:', error);
    res.status(500).json({ error: error.message || 'Checkout could not be started.' });
  }
});

app.get('/success', (_req, res) => {
  res.sendFile(path.join(__dirname, 'success.html'));
});

app.get('/cancel', (_req, res) => {
  res.sendFile(path.join(__dirname, 'cancel.html'));
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
