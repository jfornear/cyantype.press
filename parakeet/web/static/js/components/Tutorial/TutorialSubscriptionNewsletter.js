import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from 'react-helmet';
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import SyntaxHighlighter from 'react-syntax-highlighter';
import github from 'react-syntax-highlighter/dist/esm/styles/hljs/atom-one-light.js';
import ScrollSpy from "react-ui-scrollspy";
import Footer from '../Footer';

/* ─── Dispatch design tokens (mirrors theme.css) ─── */
const D = {
  fontSerif: '"Source Serif 4", Georgia, serif',
  fontDisplay: '"Inter Display", "Inter", system-ui, sans-serif',
  fontUI: '"Inter", system-ui, sans-serif',
  colorText: '#404447',
  colorMuted: '#617180',
  colorFaint: '#9FA6AB',
  colorLink: '#08c',
  colorBg: '#fff',
  colorRule: '#EAEDF0',
  contentWidth: 640,
};

/* ─── Browser window wrapper ─── */
const MockBrowser = ({ children, height }) => (
  <div style={{
    border: `1px solid ${D.colorRule}`,
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    pointerEvents: 'none',
    userSelect: 'none',
    background: D.colorBg,
    fontFamily: D.fontUI,
    fontSize: 14,
    fontWeight: 400,
    lineHeight: 1.5,
    letterSpacing: 'normal',
    color: D.colorText,
    marginBottom: 32,
  }}>
    <div style={{
      height: 36,
      background: '#f6f6f6',
      borderBottom: `1px solid ${D.colorRule}`,
      display: 'flex',
      alignItems: 'center',
      padding: '0 14px',
      gap: 6,
    }}>
      <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#EAEDF0' }} />
      <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#EAEDF0' }} />
      <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#EAEDF0' }} />
    </div>
    <div style={{ height: height || 'auto', overflow: 'hidden' }}>
      {children}
    </div>
  </div>
);

/* ─── Dispatch public nav ─── */
const MockPublicNav = ({ siteTitle }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '14px 32px',
    borderBottom: `1px solid ${D.colorRule}`,
    background: D.colorBg,
  }}>
    <span style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 15, color: '#111', letterSpacing: '-0.02em' }}>
      {siteTitle || 'The Acme Letter'}
    </span>
    <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: D.colorMuted }}>Archive</span>
      <span style={{ fontSize: 13, color: D.colorMuted }}>About</span>
      <span style={{
        fontSize: 13, fontWeight: 500, padding: '6px 14px',
        background: '#111', color: '#fff', borderRadius: 6,
      }}>Subscribe</span>
    </div>
  </div>
);

/* ─── Dispatch admin nav ─── */
const MockAdminNav = () => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px',
    height: 52,
    borderBottom: `1px solid ${D.colorRule}`,
    background: D.colorBg,
  }}>
    <span style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 15, color: '#111', letterSpacing: '-0.02em' }}>
      Dispatch
    </span>
    <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <span style={{ fontSize: 13, color: D.colorMuted, padding: '6px 10px', borderRadius: 5 }}>Posts</span>
      <span style={{
        fontSize: 13, fontWeight: 500, padding: '6px 14px',
        background: '#111', color: '#fff', borderRadius: 6,
      }}>+ New post</span>
    </div>
  </div>
);

/* ─── Micro-meta label ─── */
const MicroMeta = ({ children }) => (
  <span style={{
    fontSize: 11, fontWeight: 600, letterSpacing: '0.04em',
    textTransform: 'uppercase', color: D.colorFaint,
  }}>{children}</span>
);

/* ─── Mock subscribe form ─── */
const MockSubscribeForm = () => (
  <div style={{ display: 'flex', gap: 8, maxWidth: 360 }}>
    <div style={{
      flex: 1, padding: '9px 12px', border: `1px solid ${D.colorRule}`,
      borderRadius: 6, fontSize: 14, color: D.colorMuted, background: '#fafafa',
    }}>you@example.com</div>
    <div style={{
      padding: '9px 18px', background: '#0088cc', color: '#fff',
      borderRadius: 6, fontSize: 14, fontWeight: 500, whiteSpace: 'nowrap',
    }}>Subscribe →</div>
  </div>
);

/* ─── TAG CHIP ─── */
const TagChip = ({ label }) => (
  <span style={{
    display: 'inline-block', padding: '1px 8px',
    background: D.colorRule, borderRadius: 9999,
    fontSize: 10, fontFamily: D.fontUI, color: D.colorMuted,
  }}>{label}</span>
);

/* ─── HOMEPAGE MOCKUP ─── */
const HomepageMockup = () => (
  <MockBrowser>
    <MockPublicNav />
    <div style={{ padding: '48px 32px 40px', maxWidth: 700, margin: '0 auto' }}>
      <h2 style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 28, color: '#111', letterSpacing: '-0.03em', marginBottom: 8, lineHeight: 1.2 }}>
        Thoughts on startups<br/>and technology
      </h2>
      <p style={{ fontSize: 15, color: D.colorMuted, marginBottom: 4, lineHeight: 1.6 }}>
        A weekly newsletter by Jesse Fornear.
      </p>
      <p style={{ fontSize: 13, color: D.colorFaint, marginBottom: 24 }}>Join 2,400 readers.</p>
      <MockSubscribeForm />
    </div>
    {/* Featured hero */}
    <div style={{ borderTop: `1px solid ${D.colorRule}`, borderBottom: `1px solid ${D.colorRule}`, padding: '20px 32px' }}>
      <MicroMeta>Featured</MicroMeta>
      <div style={{ padding: '16px 0', borderBottom: `1px solid ${D.colorRule}` }}>
        <MicroMeta>Apr 28, 2026 · 4 min read · <span style={{ color: D.colorLink }}>Paid</span></MicroMeta>
        <div style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 18, color: '#111', letterSpacing: '-0.02em', margin: '6px 0 8px' }}>
          The case for boring technology
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          <TagChip label="engineering" /><TagChip label="strategy" />
        </div>
      </div>
    </div>
    <div style={{ padding: '0 32px' }}>
      {[
        { title: 'Why I stopped using VS Code', date: 'May 6, 2026', paid: false, tags: ['tools'] },
        { title: 'Ship it: lessons from two years solo', date: 'Apr 14, 2026', paid: false, tags: ['startups', 'indie'] },
        { title: 'How I use Notion to run my life', date: 'Mar 31, 2026', paid: false, tags: ['productivity'] },
      ].map((post, i) => (
        <div key={i} style={{
          padding: '18px 0',
          borderBottom: i < 2 ? `1px solid ${D.colorRule}` : 'none',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <MicroMeta>{post.date} · 3 min read</MicroMeta>
            {post.paid && (
              <span style={{
                fontSize: 10, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
                padding: '2px 7px', borderRadius: 4, background: '#fff4e0', color: '#a06000',
              }}>Paid</span>
            )}
          </div>
          <div style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 15, color: '#111', letterSpacing: '-0.01em', marginBottom: 6 }}>
            {post.title}
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {post.tags.map(t => <TagChip key={t} label={t} />)}
          </div>
        </div>
      ))}
    </div>
  </MockBrowser>
);

/* ─── POST PAGE MOCKUP ─── */
const PostPageMockup = () => (
  <MockBrowser>
    <MockPublicNav />
    <div style={{ maxWidth: D.contentWidth, margin: '0 auto', padding: '48px 32px' }}>
      <MicroMeta>Jesse Fornear · May 6, 2026 · 4 min read · 7 comments</MicroMeta>
      <h1 style={{
        fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 26,
        color: '#111', letterSpacing: '-0.03em', lineHeight: 1.2,
        margin: '10px 0 10px',
      }}>Why I stopped using VS Code</h1>
      <div style={{ display: 'flex', gap: 6, marginBottom: 24 }}>
        <TagChip label="tools" /><TagChip label="devex" />
      </div>
      <div style={{ fontFamily: D.fontSerif, fontSize: 17, lineHeight: 1.7, color: D.colorText }}>
        <p style={{ marginBottom: 16 }}>
          After four years as my daily driver, I switched away from VS Code last month.
          Not because it got worse — it didn't — but because I finally found something that fits
          how I actually think when I write code.
        </p>
        <p style={{ marginBottom: 24 }}>
          The trigger was a 45-minute incident where the extension host crashed three times during
          a demo. I'd been ignoring smaller annoyances for years. This time I stopped ignoring them.
        </p>
      </div>
      {/* Paywall block */}
      <div style={{
        border: `1px solid #ffe4b3`, borderRadius: 8, background: '#fffbf2',
        padding: '28px 32px', textAlign: 'center', marginTop: 8,
      }}>
        <p style={{ fontFamily: D.fontDisplay, fontSize: 15, fontWeight: 600, color: '#111', marginBottom: 6 }}>
          Subscribe to keep reading
        </p>
        <p style={{ fontSize: 14, color: D.colorMuted, marginBottom: 20 }}>
          $9/month · Cancel anytime
        </p>
        <div style={{
          display: 'inline-block', padding: '9px 24px',
          background: '#0088cc', color: '#fff', borderRadius: 6, fontSize: 14, fontWeight: 500,
        }}>Subscribe →</div>
      </div>
    </div>
  </MockBrowser>
);

/* ─── WRITE PAGE MOCKUP ─── */
const WritePageMockup = () => (
  <MockBrowser height={340}>
    <MockAdminNav />
    <div style={{ padding: '32px 40px' }}>
      <input
        readOnly
        value="Why I stopped using VS Code"
        style={{
          display: 'block', width: '100%', border: 'none', outline: 'none',
          fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 22,
          color: '#111', letterSpacing: '-0.02em', marginBottom: 20,
          background: 'transparent',
        }}
      />
      {/* Toolbar */}
      <div style={{
        display: 'flex', gap: 4, padding: '6px 8px',
        borderTop: `1px solid ${D.colorRule}`, borderBottom: `1px solid ${D.colorRule}`,
        marginBottom: 20,
      }}>
        {['B', 'I', 'H1', 'H2', 'Link', '⦁—', '¶'].map((t, i) => (
          <div key={i} style={{
            padding: '3px 8px', borderRadius: 4, fontSize: 12,
            fontWeight: t === 'B' || t === 'I' ? 700 : 500,
            fontStyle: t === 'I' ? 'italic' : 'normal',
            color: D.colorMuted, cursor: 'default',
          }}>{t}</div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '3px 8px',
          borderRadius: 4, fontSize: 11, fontWeight: 600, color: '#a06000',
          background: '#fff4e0', letterSpacing: '0.04em', textTransform: 'uppercase',
        }}>⚡ Paywall</div>
      </div>
      {/* Editor body */}
      <div style={{ fontFamily: D.fontSerif, fontSize: 16, lineHeight: 1.7, color: D.colorMuted }}>
        After four years as my daily driver, I switched away from VS Code last month…
      </div>
    </div>
  </MockBrowser>
);

/* ─── POSTS LIST MOCKUP ─── */
const PostsListMockup = () => (
  <MockBrowser height={280}>
    <MockAdminNav />
    <div style={{ padding: '20px 24px' }}>
      {/* Filter bar */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {['All', 'Draft', 'Scheduled', 'Published'].map((f, i) => (
          <div key={i} style={{
            padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 500,
            background: i === 0 ? '#111' : 'transparent',
            color: i === 0 ? '#fff' : D.colorMuted,
            border: i === 0 ? 'none' : `1px solid ${D.colorRule}`,
          }}>{f}</div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{
          padding: '5px 12px', border: `1px solid ${D.colorRule}`,
          borderRadius: 6, fontSize: 12, color: D.colorMuted,
        }}>Search posts…</div>
      </div>
      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            {['Title', 'Status', 'Type', 'Date'].map(h => (
              <th key={h} style={{
                textAlign: 'left', padding: '6px 0', fontWeight: 600,
                fontSize: 11, letterSpacing: '0.04em', textTransform: 'uppercase',
                color: D.colorFaint, borderBottom: `1px solid ${D.colorRule}`,
              }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { title: 'Why I stopped using VS Code', status: 'Published', type: 'Free', date: 'May 6' },
            { title: 'The case for boring technology', status: 'Published', type: 'Paid', date: 'Apr 28' },
            { title: 'New draft (untitled)', status: 'Draft', type: 'Free', date: 'May 7' },
          ].map((row, i) => (
            <tr key={i} style={{ borderBottom: `1px solid ${D.colorRule}` }}>
              <td style={{ padding: '10px 0', color: '#111', fontWeight: 500 }}>{row.title}</td>
              <td style={{ padding: '10px 0' }}>
                <span style={{
                  fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 100,
                  background: row.status === 'Published' ? '#e8f5e9' : '#f5f5f5',
                  color: row.status === 'Published' ? '#2e7d32' : D.colorMuted,
                  letterSpacing: '0.03em', textTransform: 'uppercase',
                }}>{row.status}</span>
              </td>
              <td style={{ padding: '10px 0', color: D.colorMuted }}>{row.type}</td>
              <td style={{ padding: '10px 0', color: D.colorFaint }}>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </MockBrowser>
);

/* ─── EMAIL MOCKUP ─── */
const EmailMockup = () => (
  <MockBrowser>
    <div style={{ background: '#f5f5f5', padding: '32px 24px', fontFamily: D.fontUI }}>
      <div style={{
        maxWidth: 480, margin: '0 auto', background: '#fff',
        border: `1px solid ${D.colorRule}`, borderRadius: 8, padding: 36,
      }}>
        <p style={{ fontSize: 14, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 28 }}>
          The Acme Letter
        </p>
        <h3 style={{ fontFamily: D.fontDisplay, fontSize: 20, fontWeight: 600, color: '#111', letterSpacing: '-0.02em', marginBottom: 10 }}>
          You're subscribed!
        </h3>
        <p style={{ fontSize: 14, lineHeight: 1.6, color: D.colorMuted, marginBottom: 22 }}>
          Welcome to The Acme Letter. Your subscription is confirmed — you'll receive new posts in your inbox as they are published.
        </p>
        <div style={{
          display: 'inline-block', padding: '10px 22px',
          background: '#0088cc', color: '#fff', borderRadius: 6,
          fontSize: 13, fontWeight: 500, marginBottom: 24,
        }}>Visit The Acme Letter</div>
        <div style={{ borderTop: `1px solid ${D.colorRule}`, paddingTop: 18, fontSize: 12, color: D.colorFaint }}>
          You can <span style={{ color: D.colorLink }}>unsubscribe</span> at any time.
        </div>
      </div>
    </div>
  </MockBrowser>
);

/* ─── BROADCAST EMAIL MOCKUP ─── */
const BroadcastEmailMockup = () => (
  <MockBrowser>
    <div style={{ background: '#f5f5f5', padding: '32px 24px', fontFamily: D.fontUI }}>
      <div style={{ maxWidth: 500, margin: '0 auto', background: '#fff', border: `1px solid ${D.colorRule}`, borderRadius: 8, padding: 36 }}>
        <p style={{ fontSize: 13, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 22 }}>
          The Acme Letter
        </p>
        <h3 style={{ fontFamily: D.fontDisplay, fontSize: 20, fontWeight: 600, color: '#111', letterSpacing: '-0.02em', marginBottom: 14, lineHeight: 1.3 }}>
          Why I stopped using VS Code
        </h3>
        <div style={{ fontFamily: D.fontSerif, fontSize: 15, lineHeight: 1.7, color: D.colorText, marginBottom: 20 }}>
          <p style={{ marginBottom: 12 }}>
            After four years as my daily driver, I switched away from VS Code last month. Not because it got worse — it didn't — but because I finally found something that fits how I actually think when I write code.
          </p>
          <p style={{ color: D.colorMuted }}>The trigger was a 45-minute incident where the extension host crashed three times during a demo…</p>
        </div>
        <div style={{ padding: '10px 20px', background: D.colorLink, color: '#fff', borderRadius: 6, fontSize: 13, fontWeight: 500, display: 'inline-block', marginBottom: 24 }}>
          Read the full post →
        </div>
        <div style={{ borderTop: `1px solid ${D.colorRule}`, paddingTop: 16, fontSize: 12, color: D.colorFaint }}>
          You're receiving this because you subscribed to The Acme Letter. <span style={{ color: D.colorLink }}>Unsubscribe</span>.
        </div>
      </div>
    </div>
  </MockBrowser>
);

/* ─── PRICING PAGE MOCKUP ─── */
const PricingPageMockup = () => (
  <MockBrowser>
    <MockPublicNav />
    <div style={{ maxWidth: 480, margin: '40px auto', padding: '0 32px 48px' }}>
      <h2 style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 24, color: '#111', letterSpacing: '-0.03em', marginBottom: 6, lineHeight: 1.2 }}>
        Subscribe to The Acme Letter
      </h2>
      <p style={{ fontSize: 14, color: D.colorMuted, marginBottom: 28 }}>
        Full access to all paid posts, delivered to your inbox.
      </p>
      <div style={{ border: `1px solid ${D.colorRule}`, borderRadius: 10, padding: '28px 28px 24px', background: '#fff' }}>
        <div style={{ textAlign: 'center', marginBottom: 22, paddingBottom: 20, borderBottom: `1px solid ${D.colorRule}` }}>
          <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: D.colorFaint, marginBottom: 6 }}>Annual</div>
          <div style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 38, color: '#111', lineHeight: 1 }}>
            $99<span style={{ fontSize: 17, fontWeight: 400, color: D.colorMuted }}>/year</span>
          </div>
        </div>
        {['All past and future posts', 'New posts in your inbox', 'Cancel future renewals anytime'].map((f, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10, fontSize: 14, color: D.colorMuted }}>
            <span style={{ color: D.colorLink, fontWeight: 700, flexShrink: 0 }}>✓</span>
            <span>{f}</span>
          </div>
        ))}
        <div style={{ marginTop: 20, padding: '11px 0', background: D.colorLink, color: '#fff', borderRadius: 6, textAlign: 'center', fontSize: 14, fontWeight: 600 }}>
          Subscribe with Stripe →
        </div>
        <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12, color: D.colorFaint }}>
          Secure checkout · Cancel future renewals anytime
        </div>
      </div>
    </div>
  </MockBrowser>
);

/* ─── ACCOUNT PAGE MOCKUP ─── */
const AccountPageMockup = () => (
  <MockBrowser height={270}>
    <MockAdminNav />
    <div style={{ padding: '28px 40px', fontFamily: D.fontUI }}>
      <h2 style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 18, color: '#111', letterSpacing: '-0.02em', marginBottom: 22 }}>Account</h2>
      <div style={{ display: 'flex', gap: 40, marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: D.colorFaint, marginBottom: 6 }}>Email</div>
          <div style={{ fontSize: 14, color: D.colorText }}>sarah@example.com</div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: D.colorFaint, marginBottom: 6 }}>Subscription</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 14, color: D.colorText }}>Annual plan · $99/year</span>
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', padding: '2px 8px', borderRadius: 100, background: '#e8f5e9', color: '#2e7d32' }}>Active</span>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <div style={{ padding: '8px 16px', background: '#111', color: '#fff', borderRadius: 6, fontSize: 13, fontWeight: 500 }}>Manage billing</div>
        <div style={{ padding: '8px 16px', border: `1px solid ${D.colorRule}`, borderRadius: 6, fontSize: 13, color: D.colorMuted }}>Cancel subscription</div>
      </div>
    </div>
  </MockBrowser>
);

/* ─── SUBSCRIBER LIST MOCKUP ─── */
const SubscriberListMockup = () => (
  <MockBrowser height={290}>
    <MockAdminNav />
    <div style={{ padding: '20px 24px', fontFamily: D.fontUI }}>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, alignItems: 'center' }}>
        {['All (847)', 'Confirmed (731)', 'Paid (112)'].map((f, i) => (
          <div key={i} style={{ padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 500, background: i === 0 ? '#111' : 'transparent', color: i === 0 ? '#fff' : D.colorMuted, border: i === 0 ? 'none' : `1px solid ${D.colorRule}` }}>{f}</div>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ padding: '5px 12px', border: `1px solid ${D.colorRule}`, borderRadius: 6, fontSize: 12, color: D.colorMuted }}>Export CSV</div>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr>
            {['Email', 'Status', 'Plan', 'Joined'].map(h => (
              <th key={h} style={{ textAlign: 'left', padding: '6px 0', fontWeight: 600, fontSize: 11, letterSpacing: '0.04em', textTransform: 'uppercase', color: D.colorFaint, borderBottom: `1px solid ${D.colorRule}` }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[
            { email: 'sarah@example.com', status: 'Confirmed', paid: true, date: 'May 1' },
            { email: 'alex@example.com', status: 'Confirmed', paid: false, date: 'Apr 28' },
            { email: 'pending@example.com', status: 'Pending', paid: false, date: 'May 7' },
          ].map((row, i) => (
            <tr key={i} style={{ borderBottom: `1px solid ${D.colorRule}` }}>
              <td style={{ padding: '10px 0', color: '#111' }}>{row.email}</td>
              <td style={{ padding: '10px 0' }}>
                <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 8px', borderRadius: 100, background: row.status === 'Confirmed' ? '#e8f5e9' : '#f5f5f5', color: row.status === 'Confirmed' ? '#2e7d32' : D.colorMuted, textTransform: 'uppercase', letterSpacing: '0.03em' }}>{row.status}</span>
              </td>
              <td style={{ padding: '10px 0' }}>
                {row.paid
                  ? <span style={{ fontSize: 11, fontWeight: 600, padding: '2px 7px', borderRadius: 4, background: '#fff4e0', color: '#a06000', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Paid</span>
                  : <span style={{ color: D.colorFaint }}>Free</span>}
              </td>
              <td style={{ padding: '10px 0', color: D.colorFaint }}>{row.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </MockBrowser>
);

/* ─── SETTINGS PAGE MOCKUP ─── */
const SettingsPageMockup = () => (
  <MockBrowser height={320}>
    <MockAdminNav />
    <div style={{ padding: '24px 40px', fontFamily: D.fontUI }}>
      <h2 style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 18, color: '#111', letterSpacing: '-0.02em', marginBottom: 24 }}>Settings</h2>
      <div style={{ display: 'grid', gap: 18 }}>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Site name</label>
          <div style={{ padding: '8px 12px', border: `1px solid ${D.colorRule}`, borderRadius: 6, fontSize: 14, color: '#111', background: '#fafafa' }}>The Acme Letter</div>
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Tagline</label>
          <div style={{ padding: '8px 12px', border: `1px solid ${D.colorRule}`, borderRadius: 6, fontSize: 14, color: '#111', background: '#fafafa' }}>Weekly dispatches on startups and technology</div>
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>Logo</label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: 8, background: D.colorRule, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: D.colorFaint }}>PNG</div>
            <div style={{ padding: '6px 14px', border: `1px solid ${D.colorRule}`, borderRadius: 6, fontSize: 13, color: D.colorMuted }}>Upload image</div>
          </div>
        </div>
        <div>
          <label style={{ fontSize: 12, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', display: 'block', marginBottom: 8 }}>Footer links</label>
          <div style={{ display: 'flex', gap: 16 }}>
            {['RSS feed', 'About page', 'Twitter'].map((lbl, i) => (
              <label key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: D.colorMuted }}>
                <div style={{ width: 14, height: 14, borderRadius: 3, background: i < 2 ? D.colorLink : D.colorRule, border: `1px solid ${i < 2 ? D.colorLink : D.colorRule}` }} />
                {lbl}
              </label>
            ))}
          </div>
        </div>
        <div>
          <div style={{ padding: '8px 20px', background: '#111', color: '#fff', borderRadius: 6, fontSize: 13, fontWeight: 500, display: 'inline-block' }}>Save settings</div>
        </div>
      </div>
    </div>
  </MockBrowser>
);


/* ─── SEARCH PAGE MOCKUP ─── */
const SearchPageMockup = () => (
  <MockBrowser>
    <MockPublicNav />
    <div style={{ maxWidth: 640, margin: '0 auto', padding: '40px 32px' }}>
      <h2 style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 22, color: '#111', letterSpacing: '-0.03em', marginBottom: 20 }}>Search</h2>
      <div style={{ display: 'flex', gap: 8, marginBottom: 28 }}>
        <div style={{ flex: 1, padding: '9px 14px', border: `1px solid ${D.colorRule}`, borderRadius: 6, fontSize: 14, color: '#111', background: '#fafafa' }}>boring technology</div>
        <div style={{ padding: '9px 20px', background: D.colorLink, color: '#fff', borderRadius: 6, fontSize: 14, fontWeight: 500 }}>Search</div>
      </div>
      <div style={{ fontSize: 12, color: D.colorFaint, fontFamily: D.fontUI, marginBottom: 16 }}>2 results for "boring technology"</div>
      {[
        { title: 'The case for boring technology', date: 'Apr 28, 2026', tags: ['engineering'] },
        { title: 'Boring beats brilliant, always', date: 'Feb 12, 2026', tags: ['strategy'] },
      ].map((r, i) => (
        <div key={i} style={{ padding: '16px 0', borderBottom: `1px solid ${D.colorRule}` }}>
          <MicroMeta>{r.date}</MicroMeta>
          <div style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 15, color: D.colorLink, letterSpacing: '-0.01em', margin: '4px 0 8px' }}>{r.title}</div>
          <div style={{ display: 'flex', gap: 6 }}>{r.tags.map(t => <TagChip key={t} label={t} />)}</div>
        </div>
      ))}
    </div>
  </MockBrowser>
);

/* ─── ANALYTICS DASHBOARD MOCKUP ─── */
const AnalyticsDashboardMockup = () => {
  const sparklineData = [12, 18, 14, 22, 30, 28, 35, 42, 39, 48, 51, 58, 62, 70, 68, 75, 80, 88, 84, 91, 98, 105, 102, 110, 118, 122, 128, 135, 140, 147];
  const max = Math.max(...sparklineData);
  const min = Math.min(...sparklineData);
  const W = 260; const H = 48;
  const points = sparklineData.map((v, i) => {
    const x = (i / (sparklineData.length - 1)) * W;
    const y = H - ((v - min) / (max - min)) * H;
    return `${x},${y}`;
  }).join(' ');

  return (
    <MockBrowser height={320}>
      <MockAdminNav />
      <div style={{ padding: '20px 24px', fontFamily: D.fontUI }}>
        <div style={{ display: 'flex', gap: 16, marginBottom: 20 }}>
          {[
            { label: 'Total confirmed', value: '731' },
            { label: 'Paid', value: '112' },
            { label: 'Free', value: '619' },
            { label: 'Conversion', value: '15.3%' },
          ].map(({ label, value }) => (
            <div key={label} style={{ flex: 1, border: `1px solid ${D.colorRule}`, borderRadius: 8, padding: '12px 14px' }}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.04em', textTransform: 'uppercase', color: D.colorFaint, marginBottom: 6 }}>{label}</div>
              <div style={{ fontFamily: D.fontDisplay, fontWeight: 600, fontSize: 22, color: '#111' }}>{value}</div>
            </div>
          ))}
        </div>
        <div style={{ border: `1px solid ${D.colorRule}`, borderRadius: 8, padding: '14px 16px', marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 10 }}>Subscriber growth — last 30 days</div>
          <svg viewBox={`0 0 ${W} ${H}`} width="100%" height={H} style={{ display: 'block' }}>
            <polyline points={points} fill="none" stroke={D.colorLink} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ border: `1px solid ${D.colorRule}`, borderRadius: 8, padding: '14px 16px' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: D.colorFaint, letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 10 }}>Top posts by views</div>
          {[
            { title: 'Why I stopped using VS Code', views: 1842 },
            { title: 'The case for boring technology', views: 1204 },
            { title: 'Ship it: lessons from two years solo', views: 987 },
          ].map((p, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: i < 2 ? `1px solid ${D.colorRule}` : 'none' }}>
              <span style={{ fontSize: 13, color: '#111', fontWeight: 500 }}>{p.title}</span>
              <span style={{ fontSize: 13, color: D.colorFaint, fontFamily: D.fontUI, flexShrink: 0, marginLeft: 12 }}>{p.views.toLocaleString()} views</span>
            </div>
          ))}
        </div>
      </div>
    </MockBrowser>
  );
};

const TutorialSubscriptionNewsletter = () => {
  const loggedIn = store.getState().login.loggedIn;
  let navigate = useNavigate();

  const scrollTo = (event, querySelector) => {
    event.preventDefault();
    const refElement = document.querySelector(querySelector);
    if (refElement) {
      refElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    navigate(querySelector, { replace: true });
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView();
    }
  }, []);

  const navItems = [
    { section: 'why-dispatch', label: 'Why self-host?' },
    { section: 'what-is-dispatch', label: 'What is Dispatch?' },
    { section: 'getting-started', label: 'Getting Started', children: [
      { id: 'clone-the-repo', label: 'Clone the repo' },
      { id: 'configure-env', label: 'Configure environment' },
      { id: 'run-locally', label: 'Run locally' },
    ]},
    { section: 'your-public-site', label: 'Your Public Site', children: [
      { id: 'homepage', label: 'Homepage' },
      { id: 'post-pages', label: 'Post pages' },
      { id: 'rss-and-seo', label: 'RSS & SEO' },
    ]},
    { section: 'writing-and-publishing', label: 'Writing & Publishing', children: [
      { id: 'the-editor', label: 'The editor' },
      { id: 'paywall-block', label: 'Paywall block' },
      { id: 'scheduling', label: 'Scheduling' },
    ]},
    { section: 'subscribers-and-email', label: 'Subscribers & Email', children: [
      { id: 'subscribe-form', label: 'Subscribe form' },
      { id: 'double-opt-in', label: 'Double opt-in' },
      { id: 'broadcast-emails', label: 'Broadcast emails' },
      { id: 'subscriber-management', label: 'Subscriber list' },
    ]},
    { section: 'subscriber-experience', label: 'Subscriber experience', children: [
      { id: 'pricing-page', label: 'Pricing page' },
      { id: 'subscriber-account', label: 'Subscriber account' },
    ]},
    { section: 'tags-and-search', label: 'Tags & Search', children: [
      { id: 'post-tags', label: 'Tags' },
      { id: 'search-page', label: 'Search' },
    ]},
    { section: 'analytics', label: 'Analytics' },
    { section: 'comments', label: 'Comments' },
    { section: 'customizing-your-site', label: 'Customizing', children: [
      { id: 'site-settings', label: 'Site settings' },
      { id: 'theme-tokens', label: 'Theme tokens' },
    ]},
    { section: 'deploying-to-production', label: 'Deploying', children: [
      { id: 'heroku', label: 'Heroku' },
      { id: 'environment-variables', label: 'Environment variables' },
    ]},
    { section: 'get-the-code', label: 'Get the code' },
  ];

  return (
    <>
      <Helmet>
        <title>Dispatch: Setup & Customization Guide</title>
        <meta name="description" content="How to set up, configure, and customize Dispatch — a self-hosted paid newsletter platform you actually own." />
        <meta property="og:title" content="Dispatch: Setup & Customization Guide" />
        <link rel="canonical" href="https://learndjangoreact.com/tutorial" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,600&display=swap" rel="stylesheet" />
      </Helmet>

      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}

      <div className="page">
        <div className="container">

          {/* Sidebar */}
          <div className="sidebar">
            <div className="sidebar-navigation">
              <h4 className="sidebar-expanded">
                <a role="button">Guide</a>
              </h4>
              {navItems.map(item => (
                <ul key={item.section}>
                  <li className="sidebar-section">
                    <a
                      data-to-scrollspy-id={item.section}
                      onClick={e => scrollTo(e, `#${item.section}`)}
                      href={`#${item.section}`}
                    >
                      <span className="active-marker"></span>
                      {item.label}
                    </a>
                  </li>
                  {item.children && (
                    <ul>
                      {item.children.map(child => (
                        <li key={child.id}>
                          <a
                            data-to-scrollspy-id={child.id}
                            onClick={e => scrollTo(e, `#${child.id}`)}
                            href={`#${child.id}`}
                          >
                            <span className="active-marker"></span>
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </ul>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="content">
            <div className="article">
              <h1 className="title">Dispatch: Setup &amp; Customization Guide</h1>
              <p className="subtitle">
                Dispatch is a self-hosted paid newsletter platform you actually own. Clone the repo, configure a few environment variables, and you have a production-ready newsletter site — with a Lexical writing editor, double opt-in subscriptions, SendGrid email, Stripe payments, and no revenue cut.
              </p>
              <hr />

              <ScrollSpy activeClass="active" offsetTop={20} offsetBottom={20} scrollThrottle={0} useBoxMethod>

                {/* ── Why self-host ── */}
                <section id="why-dispatch" className="anchor-h2">
                  <h2>Why self-host your newsletter?</h2>
                  <p>
                    Newsletter platforms like Substack are convenient — until they're not. They take <strong>10% of every dollar</strong> your subscribers pay. Your list lives in their database. If they change their terms, raise their cut, or shut down a feature, you find out when it happens — not before.
                  </p>
                  <p>
                    Ghost is an alternative, but the managed SaaS starts at $9/month and scales to $199/month as your list grows. Self-hosting Ghost means managing a Node.js server yourself.
                  </p>
                  <p>
                    Dispatch is a different approach: <strong>you get the full source code</strong> of a production-ready newsletter platform, deploy it to Heroku in one command, and connect your own Stripe account. Revenue goes directly to you. Your subscribers are rows in your Postgres database — export them any time, move hosting any time, shut it down any time.
                  </p>

                  {/* Comparison table */}
                  <div style={{ overflowX: 'auto', margin: '28px 0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, fontFamily: D.fontUI }}>
                      <thead>
                        <tr style={{ borderBottom: `2px solid ${D.colorRule}` }}>
                          <th style={{ textAlign: 'left', padding: '8px 12px 10px 0', fontWeight: 600, color: D.colorFaint, fontSize: 11, letterSpacing: '0.06em', textTransform: 'uppercase' }}></th>
                          <th style={{ textAlign: 'center', padding: '8px 12px 10px', fontWeight: 600, color: '#111', fontSize: 13 }}>Dispatch</th>
                          <th style={{ textAlign: 'center', padding: '8px 12px 10px', fontWeight: 600, color: D.colorMuted, fontSize: 13 }}>Substack</th>
                          <th style={{ textAlign: 'center', padding: '8px 12px 10px', fontWeight: 600, color: D.colorMuted, fontSize: 13 }}>Ghost SaaS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          ['Revenue cut', '0%', '10% forever', '0% (but $9–$199/mo)'],
                          ['You own subscriber data', '✓ Your DB', '✗ Theirs', '✓ Your DB'],
                          ['Custom domain', '✓', '✓', '✓'],
                          ['Self-hosted', '✓', '✗', '✓ (Node.js)'],
                          ['Paywall per post', '✓', '✓', '✓'],
                          ['Multi-tier pricing (monthly + annual)', '✓', '✓', '✓'],
                          ['Comments', '✓ with moderation', '✓', '✓'],
                          ['Tags & search', '✓', '✓', '✓'],
                          ['Analytics dashboard', '✓', '✓ (basic)', '✓'],
                          ['One-time cost to own code', '$99/year license', 'N/A', 'N/A'],
                          ['Hosting cost', '~$7/mo Heroku', '$0', '$9–$199/mo'],
                        ].map(([label, dispatch, substack, ghost], i) => (
                          <tr key={i} style={{ borderBottom: `1px solid ${D.colorRule}` }}>
                            <td style={{ padding: '10px 12px 10px 0', color: D.colorMuted, fontWeight: 500 }}>{label}</td>
                            <td style={{ padding: '10px 12px', textAlign: 'center', color: '#111', fontWeight: 500, background: '#f8fdff' }}>{dispatch}</td>
                            <td style={{ padding: '10px 12px', textAlign: 'center', color: D.colorMuted }}>{substack}</td>
                            <td style={{ padding: '10px 12px', textAlign: 'center', color: D.colorMuted }}>{ghost}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <p style={{ fontSize: 14, color: D.colorMuted, fontStyle: 'italic' }}>
                    At 100 paid subscribers × $99/year: Substack keeps $990. Dispatch keeps it in your pocket.
                  </p>
                </section>

                <hr />

                {/* ── What is Dispatch ── */}
                <section id="what-is-dispatch" className="anchor-h2">
                  <h2>What is Dispatch?</h2>
                  <p>Dispatch is a self-hosted newsletter platform you deploy once and own forever. Same features as the SaaS alternatives — writing editor, subscriber management, paid posts, email broadcasts — running on your own server with your own Stripe and SendGrid accounts.</p>
                  <p>The stack:</p>
                  <ul>
                    <li><strong>Backend</strong> — Django 5, Django REST Framework, dj-rest-auth, Celery, Redis</li>
                    <li><strong>Frontend</strong> — React 18, Vite, TypeScript, Tailwind v4, Lexical editor</li>
                    <li><strong>Email</strong> — SendGrid (confirmation, welcome, and broadcast)</li>
                    <li><strong>Payments</strong> — Stripe subscriptions</li>
                    <li><strong>Reading surface</strong> — Server-rendered Django templates with <code className="code-text">@tailwindcss/typography</code></li>
                  </ul>
                </section>

                <hr />

                {/* ── Getting Started ── */}
                <section id="getting-started" className="anchor-h2">
                  <h2>Getting Started</h2>
                  <p>This section walks you through cloning the repo, setting environment variables, and running Dispatch locally in about ten minutes.</p>
                </section>

                <section id="clone-the-repo" className="anchor-h3">
                  <h3>Clone the repo</h3>
                  <p>You'll need Python 3.12+, Node 20+, and Redis installed. On macOS with Homebrew:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`brew install python@3.12 node redis\nbrew services start redis`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Clone Dispatch into your projects directory:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`git clone https://github.com/jfornear/dispatch.git\ncd dispatch`}
                    </SyntaxHighlighter>
                  </div>
                </section>

                <section id="configure-env" className="anchor-h3">
                  <h3>Configure environment</h3>
                  <p>Create a <code className="code-text">backend/.env</code> file from the example:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`cp backend/.env.example backend/.env`}
                    </SyntaxHighlighter>
                  </div>
                  <p>The minimum required variables for local development:</p>
                  <div className="highlight">
                    <SyntaxHighlighter language="bash" style={github}>
                      {`# backend/.env

# Generate with: python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
SECRET_KEY=your-secret-key-here

# Optional for local dev — emails will log to console instead
SENDGRID_API_KEY=
FROM_EMAIL=noreply@yourdomain.com

# Your newsletter's public identity
SITE_TITLE=The Acme Letter
SITE_URL=http://localhost:8000
SITE_TAGLINE=Weekly dispatches on startups and technology`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Install Python dependencies in a virtual environment:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`python3.12 -m venv .venv\nsource .venv/bin/activate\npip install -r backend/requirements.txt`}
                    </SyntaxHighlighter>
                  </div>
                </section>

                <section id="run-locally" className="anchor-h3">
                  <h3>Run locally</h3>
                  <p>Run the database migrations and create a superuser (this will be your author account):</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`cd backend\npython manage.py migrate\npython manage.py createsuperuser`}
                    </SyntaxHighlighter>
                  </div>
                  <p>In three separate terminal tabs, start the Django server, the Vite dev server, and Celery:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`# Tab 1 — Django
cd backend && python manage.py runserver

# Tab 2 — Vite (React frontend)
cd frontend && npm install && npm run dev

# Tab 3 — Celery (background email tasks)
cd backend && celery -A config.celery worker --loglevel=info`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Visit <code className="code-text">http://localhost:8000</code> to see your homepage, and <code className="code-text">http://localhost:8000/admin/</code> to write your first post.</p>
                  <hr />
                </section>

                {/* ── Public Site ── */}
                <section id="your-public-site" className="anchor-h2">
                  <h2>Your Public Site</h2>
                  <p>Dispatch serves its reading surface as server-rendered Django templates styled with <code className="code-text">theme.css</code> CSS-variable tokens. No JavaScript required for readers.</p>
                </section>

                <section id="homepage" className="anchor-h3">
                  <h3>Homepage</h3>
                  <p>The homepage shows your site tagline, the latest 10 posts, and a prominent subscribe form. All text comes from your Django settings — no template edits needed.</p>
                  <HomepageMockup />
                  <p>The subscribe form posts to <code className="code-text">/api/subscribe/</code> with honeypot bot protection. Duplicate emails return a silent 200 to avoid enumeration.</p>
                </section>

                <section id="post-pages" className="anchor-h3">
                  <h3>Post pages</h3>
                  <p>Post pages at <code className="code-text">/p/&lt;slug&gt;/</code> render your Lexical body as HTML via a Python converter. The layout uses Source Serif 4 at 18px / 1.7 line-height, constrained to a 640px column.</p>
                  <p>Paid posts split at the paywall block. Free readers see the content above the paywall, then a subscribe CTA:</p>
                  <PostPageMockup />
                  <p>Every post page includes OG and Twitter card meta tags. If no cover image is set, Dispatch generates one automatically using Pillow.</p>
                </section>

                <section id="rss-and-seo" className="anchor-h3">
                  <h3>RSS &amp; SEO</h3>
                  <p>Out of the box you get:</p>
                  <ul>
                    <li>RSS feed at <code className="code-text">/feed/</code> — full body for free posts, excerpt + paywall note for paid</li>
                    <li>Sitemap at <code className="code-text">/sitemap.xml</code></li>
                    <li><code className="code-text">/robots.txt</code></li>
                    <li>Canonical URLs and OG/Twitter meta on every post and page</li>
                  </ul>
                  <hr />
                </section>

                {/* ── Writing ── */}
                <section id="writing-and-publishing" className="anchor-h2">
                  <h2>Writing &amp; Publishing</h2>
                  <p>The writing UI lives at <code className="code-text">/admin/write</code> — a React page served by the Vite bundle. It uses the Lexical editor with a custom paywall block plugin.</p>
                </section>

                <section id="the-editor" className="anchor-h3">
                  <h3>The editor</h3>
                  <p>Start typing in the title field and the body — your draft autosaves every 800ms via a debounced <code className="code-text">PATCH /api/posts/&lt;id&gt;/</code> call.</p>
                  <WritePageMockup />
                  <p>The toolbar supports Bold, Italic, Headings (H1–H3), Block Quote, Ordered and Unordered Lists, and Links. All content is stored as Lexical JSON in <code className="code-text">body_lexical_json</code> and converted to HTML server-side for public rendering.</p>
                </section>

                <section id="paywall-block" className="anchor-h3">
                  <h3>Paywall block</h3>
                  <p>Click the <strong>⚡ Paywall</strong> button in the toolbar to insert a paywall divider. Everything above it is free; everything below is paid-only. Only subscribers with <code className="code-text">is_paid=True</code> see the full content — everyone else sees the CTA card.</p>
                  <p>If no paywall block exists in a post, the post is treated as fully free regardless of the <code className="code-text">is_paid</code> flag.</p>
                </section>

                <section id="scheduling" className="anchor-h3">
                  <h3>Scheduling</h3>
                  <p>Click <strong>Publish</strong> in the top-right to go live immediately. All your posts — drafts, scheduled, and published — are visible in the posts list:</p>
                  <PostsListMockup />
                  <p>A Celery beat task polls every minute for posts where <code className="code-text">status="scheduled"</code> and <code className="code-text">scheduled_for &lt;= now()</code>. When one is due, it flips to <code className="code-text">published</code> and fires <code className="code-text">broadcast_post.delay()</code> — no manual step required.</p>
                  <hr />
                </section>

                {/* ── Subscribers ── */}
                <section id="subscribers-and-email" className="anchor-h2">
                  <h2>Subscribers &amp; Email</h2>
                  <p>Dispatch uses a double opt-in flow: visitors subscribe → receive a confirmation email → confirm → receive a welcome email → get all future broadcasts.</p>
                </section>

                <section id="subscribe-form" className="anchor-h3">
                  <h3>Subscribe form</h3>
                  <p>The subscribe form appears on the homepage and every post page. It's a plain HTML form (no JS required) that posts to <code className="code-text">/api/subscribe/</code>.</p>
                  <p>The form includes a hidden <code className="code-text">url</code> honeypot field. If a bot fills it in, the server returns a silent 200 without creating a subscriber.</p>
                  <p>Duplicate email addresses also return a silent 200 to prevent email enumeration.</p>
                </section>

                <section id="double-opt-in" className="anchor-h3">
                  <h3>Double opt-in</h3>
                  <p>When a new subscriber is created, a Celery task sends a confirmation email via SendGrid:</p>
                  <div className="highlight">
                    <SyntaxHighlighter language="python" style={github}>
                      {`# dispatch/subscribers/tasks.py
@app.task(bind=True, max_retries=3, default_retry_delay=60)
def send_confirmation_email(self, subscriber_id):
    # Builds confirm URL, renders branded HTML template,
    # sends via SendGrid. Retries up to 3 times on failure.
    # If SENDGRID_API_KEY is unset, logs and skips (dev-friendly).`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Clicking the confirm link hits <code className="code-text">/subscribe/confirm/&lt;token&gt;/</code>, which flips <code className="code-text">confirmed=True</code> and triggers a welcome email:</p>
                  <EmailMockup />
                  <p>One-click unsubscribe links are included in every broadcast. Clicking <code className="code-text">/unsubscribe/&lt;token&gt;/</code> sets <code className="code-text">unsubscribed_at</code> — no login required.</p>
                </section>

                <section id="broadcast-emails" className="anchor-h3">
                  <h3>Broadcast emails</h3>
                  <p>Publishing a post automatically fires <code className="code-text">broadcast_post.delay(post.pk)</code> as a Celery task. Each subscriber gets a personalized email with their own one-click unsubscribe link.</p>
                  <BroadcastEmailMockup />
                  <p>The task segments your list automatically:</p>
                  <ul>
                    <li>For <strong>free posts</strong>: sends the full post body to all confirmed subscribers</li>
                    <li>For <strong>paid posts</strong>: sends the full body to paid subscribers (<code className="code-text">is_paid=True</code>); sends a teaser excerpt + "Subscribe to read more" CTA to free subscribers</li>
                  </ul>
                  <p>The paywall split happens at the <code className="code-text">&lt;hr data-paywall="true"&gt;</code> element in your post HTML — the same divider that appears on the web page.</p>
                </section>

                <section id="subscriber-management" className="anchor-h3">
                  <h3>Subscriber list</h3>
                  <p>The subscriber list in your admin shows everyone who has signed up, their confirmation status, whether they're a paying subscriber, and when they joined. You can filter by status and export the whole list as CSV at any time — it's just a Postgres table, fully under your control.</p>
                  <SubscriberListMockup />
                  <p>Subscribers move through these states: <strong>Pending</strong> (signed up, not confirmed) → <strong>Confirmed</strong> (clicked the confirmation link) → <strong>Paid</strong> (<code className="code-text">is_paid=True</code> after a successful Stripe subscription). Unsubscribed subscribers are retained in the database with an <code className="code-text">unsubscribed_at</code> timestamp and excluded from future broadcasts.</p>
                  <hr />
                </section>

                {/* ── Subscriber experience ── */}
                <section id="subscriber-experience" className="anchor-h2">
                  <h2>What readers experience</h2>
                  <p>Here's what happens when a free subscriber hits the paywall and decides to upgrade.</p>
                </section>

                <section id="pricing-page" className="anchor-h3">
                  <h3>Pricing page</h3>
                  <p>The "Subscribe" button in the nav and the paywall CTA on post pages both link to <code className="code-text">/pricing</code> — a clean page with your plan details and a Stripe checkout button. The price, plan name, and feature bullets come from your settings, not hardcoded templates.</p>
                  <PricingPageMockup />
                  <p>Clicking "Subscribe with Stripe" calls <code className="code-text">POST /api/stripe/checkout-session/</code> and redirects to Stripe-hosted checkout. After payment, Stripe sends a <code className="code-text">customer.subscription.created</code> webhook to your app, which sets <code className="code-text">is_paid=True</code> on the subscriber and queues a welcome-paid email.</p>
                </section>

                <section id="subscriber-account" className="anchor-h3">
                  <h3>Subscriber account</h3>
                  <p>After subscribing, readers can manage their subscription from the account page. "Manage billing" and "Cancel subscription" both open the Stripe Customer Portal — hosted by Stripe, no custom cancellation UI to build.</p>
                  <AccountPageMockup />
                  <p>When a subscription is cancelled or a payment fails, Stripe fires a <code className="code-text">customer.subscription.deleted</code> webhook. Dispatch flips <code className="code-text">is_paid</code> back to <code className="code-text">False</code> automatically, and the subscriber reverts to free-tier access on their next visit.</p>
                  <hr />
                </section>

                {/* ── Tags & Search ── */}
                <section id="tags-and-search" className="anchor-h2">
                  <h2>Tags &amp; Search</h2>
                  <p>Organize your archive with tags and give readers a full-text search page — both built into Dispatch with no extra configuration.</p>
                </section>

                <section id="post-tags" className="anchor-h3">
                  <h3>Tags</h3>
                  <p>Tags are assigned from the publish dialog when you publish or schedule a post. The tag picker shows existing tags as chips; type to filter or press Enter to create a new tag on the fly.</p>
                  <p>On the public site, tag chips appear on post cards (homepage, tag archive, featured hero) and below the post title on post pages. Each tag links to its archive page at <code className="code-text">/tag/&lt;slug&gt;/</code>.</p>
                  <HomepageMockup />
                </section>

                <section id="search-page" className="anchor-h3">
                  <h3>Search</h3>
                  <p>The search page at <code className="code-text">/search</code> runs a case-insensitive <code className="code-text">icontains</code> query across post titles and excerpts. Results show as post cards with tags, capped at 20.</p>
                  <SearchPageMockup />
                  <p>When a Postgres <code className="code-text">SearchVector</code> is available, swap the ORM query for a <code className="code-text">SearchRank</code> annotation — the interface is identical.</p>
                  <hr />
                </section>

                {/* ── Analytics ── */}
                <section id="analytics" className="anchor-h2">
                  <h2>Analytics</h2>
                  <p>The analytics dashboard at <code className="code-text">/admin/analytics</code> gives you a 30-day subscriber growth sparkline, totals for confirmed and paid subscribers, free→paid conversion rate, and a top-5 post list sorted by unique page views.</p>
                  <AnalyticsDashboardMockup />
                  <p>Page views are tracked server-side using session keys — each unique session increments the hit counter on the <code className="code-text">Post</code> model. No JavaScript trackers, no cookies beyond Django's session cookie.</p>
                  <hr />
                </section>

                {/* ── Comments ── */}
                <section id="comments" className="anchor-h2">
                  <h2>Comments</h2>
                  <p>Dispatch ships with a lightweight comment system — no third-party service required. Comments are unapproved by default; a queue in the Django admin lets you review them before they appear.</p>
                  <p>The comment form at the bottom of every post page includes a hidden honeypot field. If a bot fills it in, the server discards the submission silently. Visitors can also reply to top-level comments one level deep.</p>
                  <p>Once approved, comment counts appear in the post byline and on post cards across the homepage and archive. Managing comments: go to <strong>Django admin → Comments</strong>, use the <em>Approve selected</em> or <em>Reject selected</em> bulk actions.</p>
                  <PostPageMockup />
                  <hr />
                </section>

                {/* ── Customizing ── */}
                <section id="customizing-your-site" className="anchor-h2">
                  <h2>Customizing Your Site</h2>
                  <p>Most customization happens without touching any templates. Site identity and branding are environment variables; visual design is CSS-variable tokens in <code className="code-text">theme.css</code>.</p>
                </section>

                <section id="site-settings" className="anchor-h3">
                  <h3>Site settings</h3>
                  <p>Upload a logo and set your footer links from the Settings page in the admin. No code changes, no redeploy needed.</p>
                  <SettingsPageMockup />
                  <p>Everything else — site name, tagline, subscription price, author info, accent color — is an environment variable. Set them once on Heroku and they propagate everywhere: the nav, email templates, RSS feed, OG tags, and the React admin.</p>
                  <div className="highlight">
                    <SyntaxHighlighter language="python" style={github}>
                      {`# Set on Heroku:
# heroku config:set SITE_TITLE="The Acme Letter"
# heroku config:set SITE_TAGLINE="Weekly dispatches on startups and technology"
# heroku config:set SUBSCRIPTION_PRICE="$99/year"
# heroku config:set ACCENT_COLOR="#c0392b"
# heroku config:set FROM_EMAIL="hello@yourdomain.com"`}
                    </SyntaxHighlighter>
                  </div>
                </section>

                <section id="theme-tokens" className="anchor-h3">
                  <h3>Theme tokens</h3>
                  <p>The public reading surface uses CSS custom properties defined in <code className="code-text">frontend/src/theme.css</code>. Change any token and the entire site updates:</p>
                  <div className="highlight">
                    <SyntaxHighlighter language="css" style={github}>
                      {`:root {
  /* Typography */
  --font-serif: "Source Serif 4", Georgia, serif;
  --font-sans-display: "Inter Display", "Inter", system-ui, sans-serif;
  --font-sans-ui: "Inter", system-ui, sans-serif;

  /* Colors */
  --color-text: #404447;       /* body text */
  --color-text-muted: #617180; /* secondary text */
  --color-text-faint: #9FA6AB; /* micro-meta, bylines */
  --color-link: #08c;          /* links */
  --color-link-hover: #069;

  /* Layout */
  --content-width: 640px;
  --prose-font-size: 18px;
  --prose-line-height: 1.7;

  /* Micro-meta (uppercase date/author labels) */
  --micro-meta-size: 11px;
  --micro-meta-tracking: 0.04em;
}`}
                    </SyntaxHighlighter>
                  </div>
                  <p>To switch to a different serif — say, <em>Lora</em> — update the Google Fonts import in <code className="code-text">base.html</code> and change <code className="code-text">--font-serif</code>. Everything else stays the same.</p>
                  <p><strong>Important:</strong> Tailwind and shadcn primitives are admin-only. Never apply Tailwind classes to public templates — use the <code className="code-text">theme.css</code> tokens and the <code className="code-text">.prose</code> class instead.</p>
                  <hr />
                </section>

                {/* ── Deploying ── */}
                <section id="deploying-to-production" className="anchor-h2">
                  <h2>Deploying to Production</h2>
                  <p>Dispatch ships with a <code className="code-text">Procfile</code> and production settings ready for Heroku. AWS and Cloudflare deployments work too — the key is pointing <code className="code-text">DATABASE_URL</code> and <code className="code-text">REDIS_URL</code> at managed services.</p>
                </section>

                <section id="heroku" className="anchor-h3">
                  <h3>Heroku</h3>
                  <p>Create a new Heroku app and add the Postgres and Redis add-ons:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`heroku create your-app-name
heroku addons:create heroku-postgresql:essential-0
heroku addons:create heroku-redis:mini`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Build the frontend bundle before deploying (Heroku serves the Vite manifest from Django):</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`cd frontend && npm run build && cd ..
git add frontend/dist && git commit -m "build: production Vite bundle"
git push heroku main`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Run migrations on first deploy:</p>
                  <div className="highlight terminal">
                    <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                      {`heroku run python backend/manage.py migrate
heroku run python backend/manage.py createsuperuser`}
                    </SyntaxHighlighter>
                  </div>
                </section>

                <section id="environment-variables" className="anchor-h3">
                  <h3>Environment variables</h3>
                  <p>Set these on Heroku (or your platform of choice):</p>
                  <div className="highlight">
                    <SyntaxHighlighter language="bash" style={github}>
                      {`# Required
heroku config:set SECRET_KEY="$(python -c 'from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())')"
heroku config:set DJANGO_SETTINGS_MODULE=config.settings.prod
heroku config:set SITE_URL=https://your-app-name.herokuapp.com
heroku config:set SITE_TITLE="The Acme Letter"
heroku config:set SITE_TAGLINE="Weekly dispatches on startups and technology"

# SendGrid (for email)
heroku config:set SENDGRID_API_KEY=SG.xxxxxxxxxxxxxxxxxxxx
heroku config:set FROM_EMAIL=hello@yourdomain.com

# Stripe (for paid subscriptions — Phase 2)
heroku config:set STRIPE_SECRET_KEY=sk_live_xxxxxxxxxxxxxxxxxxxx
heroku config:set STRIPE_PUBLISHABLE_KEY=pk_live_xxxxxxxxxxxxxxxxxxxx
heroku config:set STRIPE_PRICE_ID=price_xxxxxxxxxxxxxxxxxxxx`}
                    </SyntaxHighlighter>
                  </div>
                  <p>Heroku automatically sets <code className="code-text">DATABASE_URL</code> and <code className="code-text">REDIS_URL</code> when you add those add-ons. The production settings in <code className="code-text">config/settings/prod.py</code> read them with <code className="code-text">dj-database-url</code>.</p>
                </section>

                <hr />

                {/* ── Get the code ── */}
                <section id="get-the-code" className="anchor-h2">
                  <h2>Ready to own your newsletter?</h2>
                  <p>
                    Everything in this guide — the editor, the paywall, the Stripe checkout, the double opt-in flow, the email broadcasts — ships in the Dispatch repo the moment you subscribe.
                  </p>

                  {/* What you get callout */}
                  <div style={{
                    border: `1px solid ${D.colorRule}`,
                    borderRadius: 8,
                    padding: '24px 28px',
                    margin: '28px 0',
                    background: '#fafbfc',
                    fontFamily: D.fontUI,
                    fontSize: 14,
                  }}>
                    <p style={{ fontWeight: 600, color: '#111', marginBottom: 16, fontSize: 15 }}>You get:</p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {[
                        'Full source code — clone it, read it, change anything',
                        'Private GitHub repo invite within minutes of subscribing',
                        'Step-by-step deploy guide (Heroku, ready in under an hour)',
                        'Stripe, SendGrid, and S3 already wired — just add your API keys',
                        'All future updates while your subscription is active',
                        'Private Discord with priority support from the author',
                      ].map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 10 }}>
                          <span style={{ color: D.colorLink, fontWeight: 700, flexShrink: 0 }}>✓</span>
                          <span style={{ color: D.colorMuted }}>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p>
                    The tutorial you just read is free — it's the marketing funnel. The repo is what you get when you subscribe.
                  </p>

                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', margin: '28px 0' }}>
                    <Link
                      to="/pricing"
                      style={{
                        display: 'inline-block',
                        padding: '12px 28px',
                        background: D.colorLink,
                        color: '#fff',
                        borderRadius: 6,
                        fontFamily: D.fontUI,
                        fontWeight: 600,
                        fontSize: 15,
                        textDecoration: 'none',
                      }}
                    >
                      Get Dispatch — $99/year →
                    </Link>
                    <span style={{ fontSize: 13, color: D.colorFaint, fontFamily: D.fontUI }}>
                      Non-refundable · Cancel future renewals any time · Your code, always
                    </span>
                  </div>
                </section>

              </ScrollSpy>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default TutorialSubscriptionNewsletter;
