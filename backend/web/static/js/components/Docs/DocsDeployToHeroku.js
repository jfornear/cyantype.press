import React from 'react';
import { Helmet } from 'react-helmet';
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import DocsMenu from './DocsMenu';
import Footer from '../Footer';

const DocsDeployToHeroku = () => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Deploy to Heroku • Cyantype Docs</title>
        <meta name="twitter:title" content="Deploy to Heroku • Cyantype Docs" />
        <link rel="canonical" href="https://cyantype.press/docs/deploy-to-heroku" />
      </Helmet>
      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}
      <div className="page">
        <div className="container">
          <DocsMenu />
          <div className="content">
            <div className="article">
              <h1 className="title">Deploy to Heroku</h1>
              <p className="subtitle">Get your Cyantype newsletter live in under 30 minutes using Heroku's managed platform.</p>
              <hr />

              <section id="prerequisites" className="anchor-h2">
                <h2>Prerequisites</h2>
                <ul>
                  <li>A <a href="https://heroku.com" target="_blank" rel="noopener noreferrer">Heroku account</a> (free tier works for getting started)</li>
                  <li><a href="https://devcenter.heroku.com/articles/heroku-cli" target="_blank" rel="noopener noreferrer">Heroku CLI</a> installed and logged in</li>
                  <li>A SendGrid account with a verified sender domain (for email broadcasts)</li>
                  <li>An S3 bucket for media uploads (optional but recommended)</li>
                </ul>
              </section>

              <section id="create-app" className="anchor-h2">
                <h2>1. Create the Heroku app</h2>
                <pre><code>{`heroku create your-newsletter-name
heroku addons:create heroku-postgresql:essential-0
heroku addons:create heroku-redis:mini`}</code></pre>
                <p>The PostgreSQL and Redis add-ons are required. Redis powers the Celery task queue that sends email broadcasts.</p>
              </section>

              <section id="env-vars" className="anchor-h2">
                <h2>2. Set environment variables</h2>
                <p>Set these config vars in the Heroku dashboard or via the CLI:</p>
                <pre><code>{`heroku config:set DJANGO_SETTINGS_MODULE=config.settings.prod
heroku config:set SECRET_KEY=$(python3 -c "import secrets; print(secrets.token_urlsafe(50))")
heroku config:set SITE_TITLE="My Newsletter"
heroku config:set SITE_DOMAIN=your-newsletter-name.herokuapp.com
heroku config:set SENDGRID_API_KEY=SG.your-key-here
heroku config:set DEFAULT_FROM_EMAIL="My Newsletter <hello@yourdomain.com>"`}</code></pre>
                <p>If you're using a custom domain, set <code>SITE_DOMAIN</code> to your domain (e.g. <code>mynewsletter.com</code>) after you've configured it in step 6.</p>
              </section>

              <section id="s3" className="anchor-h2">
                <h2>3. Configure S3 (optional)</h2>
                <p>Without S3, uploaded images won't persist across Heroku dynos. To enable S3:</p>
                <pre><code>{`heroku config:set AWS_ACCESS_KEY_ID=your-key
heroku config:set AWS_SECRET_ACCESS_KEY=your-secret
heroku config:set AWS_STORAGE_BUCKET_NAME=your-bucket-name
heroku config:set AWS_S3_REGION_NAME=us-east-1`}</code></pre>
                <p>Make sure the bucket has public read access for the <code>media/</code> prefix and CORS configured to allow uploads from your domain.</p>
              </section>

              <section id="deploy" className="anchor-h2">
                <h2>4. Deploy</h2>
                <pre><code>{`git push heroku main`}</code></pre>
                <p>The <code>Procfile</code> starts both the Django web process and the Celery worker automatically. The first deploy builds the frontend assets via <code>package.json</code>'s build script.</p>
              </section>

              <section id="migrate" className="anchor-h2">
                <h2>5. Run migrations and create a superuser</h2>
                <pre><code>{`heroku run python backend/manage.py migrate
heroku run python backend/manage.py createsuperuser`}</code></pre>
              </section>

              <section id="custom-domain" className="anchor-h2">
                <h2>6. Add a custom domain (optional)</h2>
                <pre><code>{`heroku domains:add www.yourdomain.com
heroku domains:add yourdomain.com`}</code></pre>
                <p>Heroku will show you a DNS target. Point your domain's CNAME record to that target in your DNS provider. Then update the <code>SITE_DOMAIN</code> config var to your custom domain and redeploy.</p>
                <pre><code>{`heroku config:set SITE_DOMAIN=yourdomain.com
heroku config:set ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com`}</code></pre>
              </section>

              <section id="ssl" className="anchor-h2">
                <h2>7. Enable SSL</h2>
                <p>Heroku automatically provisions SSL certificates for custom domains on paid dynos. On the Eco/Basic dyno, run:</p>
                <pre><code>heroku certs:auto:enable</code></pre>
              </section>

              <section id="verify" className="anchor-h2">
                <h2>Verify the deployment</h2>
                <p>Open your app and sign in with the superuser credentials you created:</p>
                <pre><code>heroku open</code></pre>
                <p>The Django admin is at <code>/admin/</code>. The writer admin app is at <code>/admin-app/</code>. Try publishing a test post — if Celery is running, you'll see the email task in the Heroku logs:</p>
                <pre><code>heroku logs --tail</code></pre>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DocsDeployToHeroku;
