import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import Footer from '../Footer';

const CheckIcon = ({ color = '#0065FF' }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{ flexShrink: 0, marginTop: '2px' }}>
    <circle cx="10" cy="10" r="10" fill={color} />
    <path d="M6 10l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Section = ({ id, label, heading, children }) => (
  <section id={id} style={{ marginBottom: '80px' }}>
    {label && <div style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#0065FF', marginBottom: '12px' }}>{label}</div>}
    <h2 style={{ fontSize: '28px', fontWeight: 700, marginBottom: '16px', letterSpacing: '-0.02em' }}>{heading}</h2>
    {children}
  </section>
);

const MockBrowser = ({ children, title = 'cyantype.press' }) => (
  <div style={{ border: '1px solid #e1e4e8', borderRadius: '10px', overflow: 'hidden', marginTop: '24px', boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
    <div style={{ background: '#f6f8fa', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid #e1e4e8' }}>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57', display: 'inline-block' }} />
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E', display: 'inline-block' }} />
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840', display: 'inline-block' }} />
      <div style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#888' }}>{title}</div>
    </div>
    <div style={{ background: '#fff' }}>{children}</div>
  </div>
);

const EditorMockup = () => (
  <MockBrowser title="my-newsletter.com/admin-app/write">
    <div style={{ padding: '24px 32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <div style={{ fontSize: '13px', color: '#888' }}>← All posts</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <span style={{ fontSize: '12px', padding: '4px 10px', border: '1px solid #e1e4e8', borderRadius: '6px', color: '#666' }}>Preview</span>
          <span style={{ fontSize: '12px', padding: '4px 10px', background: '#0065FF', borderRadius: '6px', color: '#fff', fontWeight: 600 }}>Publish</span>
        </div>
      </div>
      <input style={{ width: '100%', border: 'none', fontSize: '28px', fontWeight: 700, outline: 'none', marginBottom: '16px', color: '#111' }} defaultValue="The Thursday Edition" readOnly />
      <div style={{ height: '1px', background: '#f0f0f0', margin: '16px 0' }} />
      <p style={{ color: '#444', lineHeight: 1.7, marginBottom: '12px' }}>Welcome back. This week I've been thinking about why so many newsletters fail in year two — not because the writing gets worse, but because the writer runs out of patience with the platform...</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', color: '#bbb', fontSize: '13px' }}>
        <span style={{ padding: '2px 8px', border: '1px dashed #ddd', borderRadius: '4px' }}>— paywall divider —</span>
      </div>
      <p style={{ color: '#444', lineHeight: 1.7, marginTop: '12px' }}>Paid subscribers continue reading here...</p>
    </div>
  </MockBrowser>
);

const SubscriberMockup = () => (
  <MockBrowser title="my-newsletter.com/admin-app/subscribers">
    <div style={{ padding: '20px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>1,284</div>
          <div style={{ fontSize: '12px', color: '#888' }}>Total subscribers</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', fontWeight: 700, color: '#0065FF' }}>312</div>
          <div style={{ fontSize: '12px', color: '#888' }}>Paid</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>$30,888</div>
          <div style={{ fontSize: '12px', color: '#888' }}>ARR</div>
        </div>
      </div>
      {[
        ['reader@example.com', 'Paid', '#e8f4fd', '#0065FF'],
        ['writer@example.com', 'Free', '#f6f8fa', '#888'],
        ['editor@example.com', 'Paid', '#e8f4fd', '#0065FF'],
      ].map(([email, status, bg, color]) => (
        <div key={email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #f0f0f0' }}>
          <span style={{ fontSize: '13px', color: '#444' }}>{email}</span>
          <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '20px', background: bg, color }}>{status}</span>
        </div>
      ))}
    </div>
  </MockBrowser>
);

const EmailMockup = () => (
  <MockBrowser title="The Thursday Edition — email preview">
    <div style={{ padding: '32px', maxWidth: '480px', margin: '0 auto' }}>
      <div style={{ fontWeight: 700, fontSize: '18px', marginBottom: '24px', letterSpacing: '-0.01em' }}>My Newsletter</div>
      <h2 style={{ fontWeight: 700, fontSize: '20px', marginBottom: '12px', letterSpacing: '-0.01em' }}>The Thursday Edition</h2>
      <p style={{ color: '#555', lineHeight: 1.7, fontSize: '15px' }}>Welcome back. This week I've been thinking about why so many newsletters fail in year two...</p>
      <div style={{ margin: '20px 0', padding: '14px 24px', background: '#0065FF', borderRadius: '6px', color: '#fff', textAlign: 'center', fontWeight: 600, fontSize: '14px' }}>Read the full post →</div>
      <div style={{ fontSize: '11px', color: '#aaa', textAlign: 'center' }}>You're receiving this because you subscribed · Unsubscribe</div>
    </div>
  </MockBrowser>
);

const PricingMockup = () => (
  <MockBrowser title="my-newsletter.com/pricing">
    <div style={{ padding: '32px', textAlign: 'center' }}>
      <h2 style={{ fontWeight: 700, fontSize: '22px', marginBottom: '8px' }}>Support the newsletter</h2>
      <p style={{ color: '#666', marginBottom: '24px', fontSize: '14px' }}>Get full access to every post.</p>
      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginBottom: '24px' }}>
        <div style={{ padding: '16px 24px', border: '2px solid #0065FF', borderRadius: '10px', minWidth: '120px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#0065FF', marginBottom: '4px' }}>ANNUAL</div>
          <div style={{ fontSize: '22px', fontWeight: 700 }}>$99</div>
          <div style={{ fontSize: '11px', color: '#888' }}>per year</div>
        </div>
        <div style={{ padding: '16px 24px', border: '1px solid #e1e4e8', borderRadius: '10px', minWidth: '120px' }}>
          <div style={{ fontSize: '11px', fontWeight: 600, color: '#888', marginBottom: '4px' }}>MONTHLY</div>
          <div style={{ fontSize: '22px', fontWeight: 700 }}>$9</div>
          <div style={{ fontSize: '11px', color: '#888' }}>per month</div>
        </div>
      </div>
      <div style={{ padding: '12px 32px', background: '#0065FF', borderRadius: '6px', color: '#fff', fontWeight: 600, display: 'inline-block', fontSize: '14px' }}>Subscribe now</div>
    </div>
  </MockBrowser>
);

const Features = () => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Features • Cyantype</title>
        <meta property="og:title" content="Features • Cyantype" />
        <meta name="description" content="See everything Cyantype can do — writing, publishing, paid subscriptions, email broadcasts, comments, analytics, and more." />
        <link rel="canonical" href="https://cyantype.press/features" />
      </Helmet>
      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}

      <div className="page">
        <div className="container">
          <div className="content" style={{ width: '100%', float: 'none', maxWidth: '720px' }}>
            <div className="article">
              <h1 className="title">What Cyantype can do</h1>
              <p className="subtitle">A self-hosted newsletter platform with everything built in — writing, subscriptions, email, comments, and analytics. Nothing bolted on.</p>
              <hr />

              <Section id="editor" label="Writing" heading="A writing experience that gets out of the way">
                <p>The editor is built on Lexical — the same open-source editor Facebook built for their products. Rich text, images, code blocks, and embedded video. A horizontal rule becomes your paywall cut-off: everything above is free, everything below is paid-only.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {['Rich text with images, code blocks, and embed support', 'Paywall divider — drag to set the free preview cut-off', 'Draft/publish workflow with scheduled auto-publish', 'Preview the broadcast email before sending'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
                <EditorMockup />
              </Section>

              <Section id="subscriptions" label="Payments" heading="Stripe subscriptions, fully wired">
                <p>Cyantype connects to your own Stripe account. You get 100% of revenue minus Stripe's standard processing fee. No platform cut, ever. Monthly and annual plans, free trials, gift subscriptions, and coupon codes are all supported out of the box.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {['Monthly + annual pricing with toggle', 'Free trial support — pricing page updates automatically', 'Gift subscriptions with redemption flow', 'Coupon/discount codes via Stripe dashboard', 'Billing portal — subscribers manage their own plan'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
                <PricingMockup />
              </Section>

              <Section id="email" label="Email" heading="Email broadcasts that actually land">
                <p>When you publish a post, SendGrid sends a full-fidelity HTML email to all confirmed subscribers. Paid-only content is gated in the email too — free subscribers get the teaser with a subscribe link. Deliverability features are all on by default.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {[
                    'Automatic broadcast on publish — no manual send step',
                    'Paywalled content gated in email for free subscribers',
                    'Unsubscribe header (RFC 2369 / 8058) — Gmail shows the native Unsubscribe button',
                    'Hard bounce + spam report suppression via SendGrid webhooks',
                    'Email open rate tracking — per-post open % on your posts list',
                    'Send test email — full-fidelity preview to yourself before sending',
                    'Confirmation, welcome, and cancellation flows included',
                    'Custom accent color and branding in every email',
                  ].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
                <EmailMockup />
              </Section>

              <Section id="subscribers" label="Subscribers" heading="Your subscriber list. Your data.">
                <p>Every subscriber record lives in your own database. Export the full list as CSV any time. Filter by free, paid, or unsubscribed. Import from another platform. When you move on, you take everything with you.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {['Export and import subscriber CSV', 'Filter by status: free, paid, unsubscribed', 'Subscriber growth sparkline and top post stats', 'Free → paid conversion rate in the analytics dashboard'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
                <SubscriberMockup />
              </Section>

              <Section id="comments" label="Community" heading="Comments with moderation">
                <p>Readers can leave comments on posts. Every comment hits a moderation queue — you approve or reject from the Django admin. Threaded replies go one level deep. Comment counts appear on post cards so readers can see which posts are generating discussion.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {['Approve/reject queue in Django admin', 'Threaded replies, one level deep', 'Comment count on post cards', 'Honeypot spam protection'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
              </Section>

              <Section id="reader-experience" label="Reader UX" heading="Built for readers, not just writers">
                <p>Dark mode works automatically for readers who prefer it — no JavaScript, no toggle, just a CSS media query. Post reactions let readers express themselves without creating an account. The newsletter archive paginates cleanly and is search-engine friendly.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {[
                    'Dark mode via prefers-color-scheme — no JS, no toggle',
                    'Thumbs-up / heart reactions on posts — anonymous, IP-based',
                    'Newsletter archive with prev/next pagination and ?page= URLs',
                    'Post cover image rendered as full-width hero',
                    'Paywall status persisted in a signed cookie — survives browser restarts',
                  ].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
              </Section>

              <Section id="admin-ops" label="Admin & Ops" heading="Admin tools that scale with you">
                <p>The admin panel isn't an afterthought. Search posts by title or excerpt, duplicate any post in one click, and move posts to a trash view before permanent deletion. A Celery task monitor shows recent broadcast jobs so you can debug failures without SSH.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {[
                    'Admin post search — filter by title or excerpt',
                    'Post duplication — create a draft copy, navigate there instantly',
                    'Soft delete / trash — restore or permanently delete from /admin/posts?status=deleted',
                    'Celery task monitor at /admin/tasks — inspect failed jobs',
                    'Health check at /health/ — DB + Redis + Celery status for uptime monitors',
                    'Live word count in the editor toolbar',
                    'Cmd+Shift+P keyboard shortcut to open the publish dialog',
                  ].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
              </Section>

              <Section id="branding" label="Customization" heading="Looks exactly like yours">
                <p>The entire public-facing site is controlled by CSS variables. Set your logo, tagline, accent color, and social links from the admin UI or via environment variables — no redeployment needed for branding changes.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {['CSS-variable token system — no inline overrides', 'Logo upload from the admin settings page', 'Accent color, fonts, column width all configurable', 'Custom domain — no Cyantype branding on your site'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
              </Section>

              <Section id="deploy" label="Deploy" heading="On Heroku in minutes">
                <p>A <code>Procfile</code> and <code>runtime.txt</code> are included. Set seven environment variables, run one command, and you're live. The whole deploy takes under 30 minutes the first time.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '16px' }}>
                  {['Heroku-ready out of the box', 'PostgreSQL, Redis, S3 add-ons documented', 'Full SETUP.md and DEPLOY-HEROKU.md included', 'Runs on any platform that supports Python + Node'].map(f => (
                    <div key={f} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}><CheckIcon /><span style={{ color: '#444' }}>{f}</span></div>
                  ))}
                </div>
              </Section>

              <hr />
              <div style={{ textAlign: 'center', padding: '16px 0 8px' }}>
                <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Ready to own your newsletter?</h2>
                <p style={{ color: '#617180', marginBottom: '24px' }}>$99/year — full source code, private GitHub invite, Discord access, lifetime updates.</p>
                <Link className="btn btn-medium btn-blue" to="/pricing">Get Cyantype for $99/year</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Features;
