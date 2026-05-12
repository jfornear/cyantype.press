import React from 'react';
import { Link } from "react-router-dom";
import HeaderLoggedOut from './HeaderLoggedOut';
import Footer from './Footer';

const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{flexShrink: 0, marginTop: '2px'}}>
    <circle cx="10" cy="10" r="10" fill="#0065FF" />
    <path d="M6 10l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const XIcon = () => (
  <span style={{color: '#ccc', fontSize: '18px', lineHeight: 1}}>✕</span>
);

const HomeLoggedOut = () => {
  return (
    <>
      <HeaderLoggedOut transparent={true} />

      {/* Hero */}
      <div className="cover cover-product">
        <div className="container">
          <h1>Your newsletter.<br />Your rules.</h1>
          <p className="cover-text">
            Cyantype is a self-hosted paid newsletter platform. Own your platform,
            keep 100% of your revenue, and never hand your subscribers to anyone else.
          </p>
          <div style={{display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '32px'}}>
            <Link className="cover-button" to="/pricing">Get Cyantype — $99/year</Link>
            <Link className="cover-button-outline" to="/features">See how it works</Link>
          </div>
        </div>
      </div>

      {/* Pain points */}
      <div className="section section-alt">
        <div className="container">
          <h2 className="section-heading">You built the audience. Why share the revenue?</h2>
          <div className="feature-grid feature-grid-3">
            <div className="feature-card">
              <div className="feature-card-icon">💸</div>
              <h3>Substack takes 10%</h3>
              <p>On $5,000/month that's $500 gone every month, forever. Cyantype takes nothing — just Stripe's standard processing fee.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon">🔒</div>
              <h3>Platform lock-in is real</h3>
              <p>Your subscriber list lives on their servers. When they change the rules, you find out after. Your readers aren't yours.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card-icon">🏗️</div>
              <h3>WordPress is a project</h3>
              <p>Plugins, hosting, security patches, WooCommerce. You wanted to write, not manage infrastructure.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="section">
        <div className="container">
          <h2 className="section-heading">Everything you need. Nothing you don't.</h2>
          <div className="feature-rows">
            {[
              ["Rich-text editor", "Lexical-powered editor with images, code blocks, and a paywall divider. Write in the browser, publish in one click."],
              ["Paid subscriptions", "Stripe checkout built in. Monthly or annual plans, free trials, gift subscriptions, and coupon codes."],
              ["Email broadcasts", "SendGrid sends your posts to subscribers automatically when you publish. Full-fidelity HTML, not plain text."],
              ["Comments & moderation", "Threaded comments with an approve/reject queue. Readers engage, you stay in control."],
              ["Custom branding", "Your domain, your logo, your colors. No Cyantype branding anywhere on the reader-facing site."],
              ["Analytics dashboard", "Subscriber growth, top posts by views, and free-to-paid conversion rate — all in one place."],
              ["Subscriber list you own", "Export and import CSV. Filter by status. Your data stays with you."],
              ["One-command deploy", "Procfile and runtime.txt included. Deploy to Heroku in minutes, or bring your own host."],
            ].map(([title, desc]) => (
              <div key={title} className="feature-row">
                <CheckIcon />
                <div>
                  <strong>{title}</strong>
                  <p style={{margin: '4px 0 0', color: '#617180'}}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{textAlign: 'center', marginTop: '40px'}}>
            <Link to="/features" style={{color: '#0065FF', fontWeight: 500, textDecoration: 'none'}}>
              See the full feature tour →
            </Link>
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div className="section section-alt">
        <div className="container">
          <h2 className="section-heading">How it compares</h2>
          <div style={{overflowX: 'auto'}}>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{textAlign: 'left', paddingRight: '24px'}}></th>
                  <th style={{color: '#0065FF', fontWeight: 700}}>Cyantype</th>
                  <th>Substack</th>
                  <th>WordPress</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Platform cut", "0%", "10%", "0% + plugin costs"],
                  ["Own your subscriber data", <CheckIcon />, "Limited", <CheckIcon />],
                  ["Self-hosted", <CheckIcon />, <XIcon />, <CheckIcon />],
                  ["Open source", <CheckIcon />, <XIcon />, <CheckIcon />],
                  ["Built-in payments", <CheckIcon />, <CheckIcon />, "Plugin required"],
                  ["Email broadcasts", <CheckIcon />, <CheckIcon />, "Plugin required"],
                  ["Email open rate tracking", <CheckIcon />, <CheckIcon />, "Plugin required"],
                  ["Dark mode (reader)", <CheckIcon />, <XIcon />, "Theme dependent"],
                  ["Post reactions", <CheckIcon />, <XIcon />, "Plugin required"],
                  ["One-command deploy", <CheckIcon />, "N/A", <XIcon />],
                  ["Price", "$99/year", "Free + 10%", "Hosting + plugins"],
                ].map(([label, cyantype, substack, wp]) => (
                  <tr key={label}>
                    <td style={{textAlign: 'left', paddingRight: '24px', color: '#404447'}}>{label}</td>
                    <td style={{fontWeight: 600, color: '#0065FF'}}>{cyantype}</td>
                    <td style={{color: '#617180'}}>{substack}</td>
                    <td style={{color: '#617180'}}>{wp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pricing CTA */}
      <div className="section section-cta-block">
        <div className="container" style={{textAlign: 'center'}}>
          <h2>Ready to own your newsletter?</h2>
          <p style={{color: '#617180', fontSize: '18px', maxWidth: '540px', margin: '16px auto 32px'}}>
            $99/year gets you the full source code, one-command Heroku deploy, a private GitHub invite, and lifetime updates.
          </p>
          <Link className="cover-button" to="/pricing">Get started for $99/year</Link>
          <p style={{marginTop: '20px', color: '#9FA6AB', fontSize: '14px'}}>
            Or <Link to="/docs" style={{color: '#0065FF'}}>read the docs first</Link> — everything is open and documented.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default HomeLoggedOut;
