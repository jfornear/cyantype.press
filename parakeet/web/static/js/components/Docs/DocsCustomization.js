import React from 'react';
import { Helmet } from 'react-helmet';
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import DocsMenu from './DocsMenu';
import Footer from '../Footer';

const DocsCustomization = () => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Customization • Cyantype Docs</title>
        <meta name="twitter:title" content="Customization • Cyantype Docs" />
        <link rel="canonical" href="https://cyantype.press/docs/customization" />
      </Helmet>
      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}
      <div className="page">
        <div className="container">
          <DocsMenu />
          <div className="content">
            <div className="article">
              <h1 className="title">Customization</h1>
              <p className="subtitle">Make Cyantype look exactly like your newsletter — no Cyantype branding on your public site, ever.</p>
              <hr />

              <section id="env-vars" className="anchor-h2">
                <h2>Environment variables</h2>
                <p>The fastest way to brand your site. These can be changed without redeploying — just update the Heroku config var and restart the dyno.</p>
                <pre><code>{`SITE_TITLE=My Newsletter          # Appears in the header and email subject lines
SITE_TAGLINE=Words worth reading  # Hero subtitle on the home page
SITE_DOMAIN=mynewsletter.com      # Used to build canonical URLs and unsubscribe links
ACCENT_COLOR=#0065FF              # Primary brand color (default: Cyantype blue)`}</code></pre>
              </section>

              <section id="logo" className="anchor-h2">
                <h2>Logo</h2>
                <p>Upload your logo from the Django admin under <em>Settings → Site settings</em>. Accepted formats: PNG, SVG, WebP. Recommended size: at least 128×128px. The logo appears in the site header and in every broadcast email.</p>
                <p>If no logo is uploaded, the site falls back to the <code>SITE_TITLE</code> text.</p>
              </section>

              <section id="css-tokens" className="anchor-h2">
                <h2>CSS custom properties</h2>
                <p>The entire public-facing design is driven by CSS custom properties defined in <code>frontend/src/scss/_variables.scss</code>. Override them in <code>_theme.scss</code> without touching the base styles:</p>
                <pre><code>{`// _theme.scss
:root {
  --color-accent: #7C3AED;     /* purple accent */
  --color-accent-dark: #6D28D9;
  --font-body: 'Georgia', serif;
  --font-heading: 'Playfair Display', serif;
  --column-width: 680px;       /* reading column width */
  --border-radius: 4px;        /* card corner radius */
}`}</code></pre>
                <p>After editing <code>_theme.scss</code>, rebuild the frontend (<code>npm run build</code>) and redeploy.</p>
              </section>

              <section id="fonts" className="anchor-h2">
                <h2>Custom fonts</h2>
                <p>Add a Google Fonts <code>{'<link>'}</code> to <code>backend/templates/base.html</code>, then reference the font family in <code>_theme.scss</code>. Self-hosted fonts go in <code>frontend/src/fonts/</code> and are referenced with <code>@font-face</code> in <code>_theme.scss</code>.</p>
              </section>

              <section id="email-template" className="anchor-h2">
                <h2>Email template</h2>
                <p>The broadcast email template is in <code>backend/templates/email/post_broadcast.html</code>. It's plain HTML compatible with email clients — no framework. Key variables available in the template:</p>
                <pre><code>{`{{ site_title }}     # Your newsletter name
{{ post.title }}     # Post title
{{ post.excerpt }}   # Free preview content (HTML)
{{ subscribe_url }}  # Link for free subscribers to upgrade
{{ unsubscribe_url }}# One-click unsubscribe link`}</code></pre>
                <p>The default template uses a single-column layout with your accent color. Edit it directly — just keep <code>{'{{ unsubscribe_url }}'}</code> in the footer to stay CAN-SPAM compliant.</p>
              </section>

              <section id="favicon" className="anchor-h2">
                <h2>Favicon</h2>
                <p>Replace <code>frontend/public/favicon.ico</code> and <code>frontend/public/favicon.png</code> with your own. The <code>{'<link>'}</code> tags in <code>backend/templates/base.html</code> point to these files.</p>
              </section>

              <section id="nav" className="anchor-h2">
                <h2>Navigation links</h2>
                <p>The public nav links (About, Archive, etc.) are configurable from the Django admin under <em>Settings → Navigation</em>. Add, remove, or reorder links without touching code.</p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DocsCustomization;
