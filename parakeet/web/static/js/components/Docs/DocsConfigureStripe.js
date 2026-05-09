import React from 'react';
import { Helmet } from 'react-helmet';
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import DocsMenu from './DocsMenu';
import Footer from '../Footer';

const DocsConfigureStripe = () => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Configure Stripe • Cyantype Docs</title>
        <meta name="twitter:title" content="Configure Stripe • Cyantype Docs" />
        <link rel="canonical" href="https://cyantype.press/docs/configure-stripe" />
      </Helmet>
      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}
      <div className="page">
        <div className="container">
          <DocsMenu />
          <div className="content">
            <div className="article">
              <h1 className="title">Configure Stripe</h1>
              <p className="subtitle">Connect your Stripe account to enable paid subscriptions. You keep 100% of revenue minus Stripe's standard processing fee.</p>
              <hr />

              <section id="stripe-account" className="anchor-h2">
                <h2>1. Create your Stripe account</h2>
                <p>Sign up at <a href="https://stripe.com" target="_blank" rel="noopener noreferrer">stripe.com</a> and complete identity verification. You'll need a verified bank account to receive payouts.</p>
                <p>Enable <strong>Customer Portal</strong> in the Stripe dashboard under <em>Settings → Billing → Customer portal</em>. This lets subscribers manage their own plan and payment method without contacting you.</p>
              </section>

              <section id="products" className="anchor-h2">
                <h2>2. Create your subscription products</h2>
                <p>In the Stripe dashboard, go to <em>Product catalog → Add product</em>. Create two prices under one product:</p>
                <ul>
                  <li><strong>Monthly</strong> — recurring, monthly interval (e.g. $9/month)</li>
                  <li><strong>Annual</strong> — recurring, yearly interval (e.g. $99/year)</li>
                </ul>
                <p>Copy the <strong>Price ID</strong> for each (starts with <code>price_</code>). You'll need both IDs in the next step.</p>
              </section>

              <section id="env-vars" className="anchor-h2">
                <h2>3. Set environment variables</h2>
                <p>Add these to your <code>backend/.env</code> file (local) or Heroku config vars (production):</p>
                <pre><code>{`STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_MONTHLY_PRICE_ID=price_...
STRIPE_ANNUAL_PRICE_ID=price_...`}</code></pre>
                <p>Use <code>pk_test_</code> / <code>sk_test_</code> keys during development. Test keys won't charge real cards.</p>
              </section>

              <section id="webhook" className="anchor-h2">
                <h2>4. Configure the Stripe webhook</h2>
                <p>Cyantype uses a single webhook endpoint to handle all subscription events. In the Stripe dashboard, go to <em>Developers → Webhooks → Add endpoint</em>:</p>
                <ul>
                  <li><strong>URL:</strong> <code>https://yourdomain.com/api/stripe/webhook/</code></li>
                  <li><strong>Events to listen to:</strong> select all events under <em>customer.subscription</em>, plus <code>checkout.session.completed</code>, <code>invoice.payment_succeeded</code>, and <code>invoice.payment_failed</code></li>
                </ul>
                <p>After creating the endpoint, reveal the <strong>Signing secret</strong> (<code>whsec_...</code>) and add it as <code>STRIPE_WEBHOOK_SECRET</code>.</p>
                <p>For local development, use the <a href="https://stripe.com/docs/stripe-cli" target="_blank" rel="noopener noreferrer">Stripe CLI</a> to forward events:</p>
                <pre><code>{`stripe login
stripe listen --forward-to localhost:8000/api/stripe/webhook/`}</code></pre>
                <p>The CLI prints a temporary webhook secret — use that as <code>STRIPE_WEBHOOK_SECRET</code> in local dev.</p>
              </section>

              <section id="test" className="anchor-h2">
                <h2>5. Test the integration</h2>
                <p>With the Stripe CLI running, open your local site and go to <code>/pricing</code>. Subscribe using test card <code>4242 4242 4242 4242</code> with any future expiry and CVC.</p>
                <p>After checkout completes, the webhook fires <code>checkout.session.completed</code> — Cyantype marks the subscriber as paid and sends a welcome email. Verify in the Django admin under <em>Subscribers</em>.</p>
              </section>

              <section id="free-trial" className="anchor-h2">
                <h2>Free trials (optional)</h2>
                <p>To offer a free trial, add a <code>trial_period_days</code> to your Stripe price or set it per-checkout in <code>backend/dispatch/subscribers/views.py</code>. The pricing page will automatically display "Try free for X days" when a trial is configured.</p>
              </section>

              <section id="coupons" className="anchor-h2">
                <h2>Coupon codes (optional)</h2>
                <p>Create coupons in the Stripe dashboard under <em>Product catalog → Coupons</em>. Cyantype's checkout passes the coupon code to Stripe — no code changes needed. Share the coupon code with readers and Stripe handles the discount math.</p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DocsConfigureStripe;
