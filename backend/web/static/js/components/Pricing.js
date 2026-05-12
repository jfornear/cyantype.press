import React, { useState, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { store } from '../store';

import HeaderLoggedIn from './HeaderLoggedIn';
import HeaderLoggedOut from './HeaderLoggedOut';
import Footer from './Footer';

const UpgradeModal = lazy(() => import('./UpgradeModal'));

const renderLoader = () => '';

const features = [
  'Full source for Cyantype — a self-hosted paid newsletter platform you actually own',
  'Rich-text editor (Lexical) with code blocks, image insertion, paywall divider, and draft/publish workflow',
  'Scheduled auto-publish — set a future date and it goes live automatically',
  'Email preview — render the broadcast email before sending, no SendGrid call',
  'Stripe paid subscriptions — monthly + annual tiers, checkout, billing portal, and webhook handlers',
  'Free trial support (STRIPE_TRIAL_DAYS) — pricing page and subscribe button update automatically',
  'Gift subscriptions — generate a Stripe-powered gift link, recipient redeems for instant access',
  'Coupon/discount codes — Stripe coupons accepted at checkout, input on pricing page',
  'Email broadcasts via SendGrid — confirmation, welcome, new-post, and cancellation flows',
  'Unsubscribe header (RFC 2369 / RFC 8058) — Gmail shows the native Unsubscribe button automatically',
  'Bounce + spam-report handling — SendGrid webhooks auto-suppress hard bounces',
  'Email open rate tracking — open and click events per subscriber, open rate shown on post list',
  'Send test email — full-fidelity preview to your own address before broadcasting',
  'Comments with moderation — approve/reject queue in Django admin, threaded 1 level deep, counts on cards',
  'Post reactions — thumbs-up / heart on every post, anonymous, no login required',
  'Tags + tag archive pages — tag posts, browse by tag, tag picker in publish dialog',
  'Public search across post titles and excerpts',
  'Admin search — filter posts by title or excerpt directly from the posts list',
  'Analytics dashboard — subscriber growth sparkline, top posts by views, free→paid conversion rate',
  'Subscriber list you own — export and import CSV, filter by status, pagination',
  'Dark mode — readers who prefer dark mode get it automatically, no JS required',
  'Post duplication — create a draft copy of any post in one click',
  'Soft delete / trash — posts land in a trash view before permanent deletion',
  'Celery task monitoring at /admin/tasks — inspect recent broadcast jobs and debug failures',
  'Health check at /health/ — DB + Redis + Celery status for Heroku health checks',
  'Custom branding — logo, accent color, fonts, footer links, all via env vars or admin UI',
  'S3 file storage with local filesystem fallback for dev',
  'One-command Heroku deploy (Procfile + runtime.txt included)',
  'Private GitHub repository (auto-invited the moment you pay)',
  'Private Discord with priority support',
  'Lifetime updates while your subscription is active',
];

const Pricing = () => {
  const navigate = useNavigate();
  const loggedIn = store.getState().login.loggedIn;
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handleOpen = (event) => {
    event.preventDefault();
    if (!loggedIn) {
      navigate('/join');
      return;
    }
    setShowUpgradeModal(true);
  };
  const handleClose = (event) => {
    if (event) event.preventDefault();
    setShowUpgradeModal(false);
  };

  return (
    <>
      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}
      <Helmet>
        <title>Pricing • Cyantype</title>
        <meta property="og:title" content="Pricing • Cyantype" />
        <meta name="description" content="One annual plan, $99/year. Full source code for Cyantype — a self-hosted paid newsletter platform built with Django, React, and Stripe." />
        <meta property="og:description" content="One annual plan, $99/year. Own your newsletter platform. Keep 100% of revenue." />
        <meta property="og:url" content="https://cyantype.press/pricing" />
        <link rel="canonical" href="https://cyantype.press/pricing" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: 'Cyantype — Annual',
            description: 'Full source code, private GitHub repo, and Discord access for Cyantype — a self-hosted paid newsletter platform built with Django, React, Stripe, and SendGrid.',
            brand: { '@type': 'Brand', name: 'Cyantype' },
            url: 'https://cyantype.press/pricing',
            offers: {
              '@type': 'Offer',
              price: '99.00',
              priceCurrency: 'USD',
              availability: 'https://schema.org/InStock',
              url: 'https://cyantype.press/pricing',
              priceValidUntil: '2027-12-31',
            },
          })}
        </script>
      </Helmet>

      <div className="page">
        <div className="container">
          <div className="content" style={{ width: '100%', float: 'none' }}>
            <div className="article">
              <h1 className="title">One plan. Own your newsletter.</h1>
              <p className="subtitle">
                Cyantype is a self-hosted paid newsletter platform built with
                Django, React, Stripe, and SendGrid. Keep 100% of your
                subscriber revenue minus Stripe fees, host it anywhere, and
                never worry about a platform changing the deal on you.
              </p>
              <hr />

              <div
                style={{
                  border: '1px solid #e1e4e8',
                  borderRadius: '12px',
                  padding: '32px',
                  marginTop: '2em',
                  background: '#fff',
                }}
              >
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                  <div style={{ textTransform: 'uppercase', letterSpacing: '0.06em', color: '#666', fontSize: '0.875em' }}>
                    Annual
                  </div>
                  <div style={{ fontWeight: 600, lineHeight: 1, marginTop: '8px', fontSize: '2.75em' }}>
                    <span style={{ fontSize: '0.6em', verticalAlign: 'top' }}>$</span>99
                    <span style={{ fontSize: '0.4em', fontWeight: 400, color: '#666' }}> / year</span>
                  </div>
                  <div style={{ color: '#666', marginTop: '8px', fontSize: '0.875em' }}>
                    Non-refundable. <Link to="/refund-policy">Read the refund policy</Link>.
                  </div>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px' }}>
                  {features.map((feature) => (
                    <li key={feature} style={{ display: 'flex', alignItems: 'flex-start', padding: '6px 0' }}>
                      <svg width="23" height="23" viewBox="0 0 23 23" style={{ flexShrink: 0, marginRight: '8px', marginTop: '4px' }}>
                        <g fill="none" fillRule="evenodd">
                          <path
                            fill="#0065FF"
                            d="M17.0509,6.2808 L9.7469,13.7548 L7.7659,11.5128 C6.8989,10.7648 5.5369,11.6368 6.1559,12.7588 L8.5089,16.7448 C8.8799,17.2428 9.7469,17.7408 10.6129,16.7448 C10.9849,16.2458 18.0409,7.4018 18.0409,7.4018 C18.9079,6.4058 17.7939,5.5338 17.0509,6.2808"
                          />
                        </g>
                      </svg>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleOpen}
                  className="btn btn-medium btn-full btn-blue"
                >
                  {loggedIn ? 'Upgrade for $99/year' : 'Sign up to upgrade'}
                </button>
                <div style={{ textAlign: 'center', marginTop: '12px', color: '#888', fontSize: '0.8125em' }}>
                  Secure checkout via Stripe · cancel future renewals anytime
                </div>
              </div>

              <h2 style={{ marginTop: '2em' }}>Frequently asked</h2>

              <h3>Why isn&rsquo;t there a free trial?</h3>
              <p>Because the moment you pay we invite your GitHub account to the private repo and you can clone the entire codebase. There&rsquo;s no way to take that back, so the price is the price.</p>

              <h3>Can I host it on something other than Heroku?</h3>
              <p>Yes. The example app deploys cleanly to Heroku, AWS Elastic Beanstalk, and Cloudflare Workers + R2. Each has a step-by-step guide.</p>

              <h3>Do I need to keep paying to keep using the code?</h3>
              <p>No. The code you cloned is yours forever. Cancelling stops your access to future updates, the private repo, and the Discord &mdash; but anything you already deployed keeps running.</p>

              <h3>Will you refund me if I change my mind?</h3>
              <p>No. <Link to="/refund-policy">Full policy here</Link>. Email <a href="mailto:jesse@cyantype.press">jesse@cyantype.press</a> with questions <em>before</em> you buy.</p>
            </div>
          </div>
        </div>
      </div>

      <Suspense fallback={renderLoader()}>
        <UpgradeModal
          showUpgradeModal={showUpgradeModal}
          closeUpgradeModal={handleClose}
          openUpgradeModal={handleOpen}
          buttonText="Upgrade for $99/year"
        />
      </Suspense>
      <Footer />
    </>
  );
};

export default Pricing;
