import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import DocsMenu from './DocsMenu';
import Footer from '../Footer';

const DocsGettingStarted = () => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Getting Started • Cyantype Docs</title>
        <meta name="twitter:title" content="Getting Started • Cyantype Docs" />
        <link rel="canonical" href="https://cyantype.press/docs/getting-started" />
      </Helmet>
      {loggedIn ? <HeaderLoggedIn /> : <HeaderLoggedOut />}
      <div className="page">
        <div className="container">
          <DocsMenu />
          <div className="content">
            <div className="article">
              <h1 className="title">Getting Started</h1>
              <p className="subtitle">Get a Cyantype instance running on your laptop in about 10 minutes.</p>
              <hr />

              <section id="prerequisites" className="anchor-h2">
                <h2>Prerequisites</h2>
                <ul>
                  <li>Python 3.12</li>
                  <li>Node 20+</li>
                  <li>Redis (for Celery task queue)</li>
                  <li>Git</li>
                </ul>
                <p>SQLite is used in dev — no Postgres setup required locally.</p>
              </section>

              <section id="clone" className="anchor-h2">
                <h2>1. Clone and create a virtual environment</h2>
                <pre><code>{`git clone https://github.com/jfornear/dispatch.git
cd dispatch
python3.12 -m venv .venv
source .venv/bin/activate`}</code></pre>
              </section>

              <section id="install" className="anchor-h2">
                <h2>2. Install Python dependencies</h2>
                <pre><code>pip install -r backend/requirements.txt</code></pre>
              </section>

              <section id="configure" className="anchor-h2">
                <h2>3. Configure environment</h2>
                <p>Copy the example env file and fill in the blanks:</p>
                <pre><code>cp backend/.env.example backend/.env</code></pre>
                <p>At minimum you need:</p>
                <pre><code>{`DJANGO_SETTINGS_MODULE=config.settings.dev
SECRET_KEY=any-random-string-for-local-dev
SITE_TITLE=My Newsletter`}</code></pre>
                <p>Leave <code>SENDGRID_API_KEY</code> empty in dev — emails print to the console. Leave Stripe vars empty until you need to test payments.</p>
              </section>

              <section id="migrate" className="anchor-h2">
                <h2>4. Run database migrations</h2>
                <pre><code>{`cd backend
python manage.py migrate
python manage.py createsuperuser`}</code></pre>
              </section>

              <section id="frontend" className="anchor-h2">
                <h2>5. Install frontend dependencies and start Vite</h2>
                <p>In a second terminal:</p>
                <pre><code>{`cd frontend
npm install
npm run dev`}</code></pre>
                <p>The Vite dev server runs on <code>http://localhost:5173</code>. Django proxies asset requests from <code>http://localhost:8000</code>.</p>
              </section>

              <section id="celery" className="anchor-h2">
                <h2>6. Start Redis and Celery (optional)</h2>
                <p>If you want email tasks to run during local dev:</p>
                <pre><code>{`# terminal 3 — Redis
redis-server

# terminal 4 — Celery worker
cd backend
celery -A config.celery worker --loglevel=info`}</code></pre>
                <p>Without Celery running, email tasks are queued but not executed. Emails fall back to the console backend in dev regardless.</p>
              </section>

              <section id="runserver" className="anchor-h2">
                <h2>7. Run the Django development server</h2>
                <pre><code>{`cd backend
python manage.py runserver`}</code></pre>
                <p>Visit <code>http://localhost:8000</code>. The Django admin is at <code>/admin/</code>. The React admin app is at <code>/admin-app/</code> after you create a superuser and log in.</p>
              </section>

              <section id="tests" className="anchor-h2">
                <h2>Running tests</h2>
                <pre><code>{`cd backend
python manage.py test`}</code></pre>
              </section>

              {!loggedIn &&
                <section id="get-access" className="anchor-h2">
                  <h2>Get access to the source code</h2>
                  <p><Link to="/pricing">Purchase a Cyantype license</Link> to get invited to the private GitHub repository and access to the Discord community.</p>
                </section>
              }
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default DocsGettingStarted;
