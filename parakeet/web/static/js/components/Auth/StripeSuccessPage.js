import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import Footer from '../Footer';

export default class StripeSuccessPage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      loggedIn: store.getState().login.loggedIn,
      loggedInEmail: store.getState().login.user.email,
      loading: true,
    };
  }

  componentDidMount() {
    if (document.getElementById('react')) {
      document.getElementById('react').scrollTop = 0;
    }
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');

    if (!sessionId) {
      this.setState({ loading: false });
      return;
    }

    fetch('/api/checkout-session/' + sessionId)
      .then((result) => result.json())
      .then(() => {
        if (this.props.onStripeSuccess) {
          return this.props.onStripeSuccess();
        }
      })
      .catch(() => {})
      .finally(() => {
        this.setState({ loading: false });
      });
  }

  render() {
    return (
      <>
        <Helmet>
          <title>You're in! • Learn Django & React</title>
          <meta name="robots" content="noindex" />
        </Helmet>
        <HeaderLoggedIn />
        <div className="page">
          <div className="container">
            <div className="page-centered" style={{ maxWidth: '640px', margin: '40px auto' }}>
              <h1 style={{ marginBottom: '8px' }}>You&rsquo;re in.</h1>
              <p style={{ color: '#666', marginBottom: '32px' }}>
                Your annual subscription to Learn Django &amp; React is active.
                Here&rsquo;s what to do next:
              </p>

              <ol style={{ paddingLeft: '20px', lineHeight: 1.6 }}>
                <li style={{ marginBottom: '16px' }}>
                  <strong>Accept the GitHub invite.</strong> We just emailed{' '}
                  <code>{this.state.loggedInEmail}</code> with an invite to the
                  private repo. You can also accept it directly at{' '}
                  <a
                    href="https://github.com/settings/organizations"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    github.com/settings/organizations
                  </a>
                  .
                </li>
                <li style={{ marginBottom: '16px' }}>
                  <strong>Clone the repo.</strong>{' '}
                  <a
                    href="https://github.com/Learn-Django-React/dispatch"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Learn-Django-React/dispatch
                  </a>{' '}
                  has the full codebase and a step-by-step README for Heroku,
                  AWS, and Cloudflare.
                </li>
                <li style={{ marginBottom: '16px' }}>
                  <strong>Join the private Discord.</strong> Reply to the
                  welcome email or write{' '}
                  <a href="mailto:jesse@learndjangoreact.com">jesse@learndjangoreact.com</a>{' '}
                  for the invite link.
                </li>
              </ol>

              <div
                style={{
                  marginTop: '32px',
                  padding: '16px',
                  background: '#f6f8fa',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  color: '#555',
                }}
              >
                <strong>Didn&rsquo;t receive the invite?</strong> Check spam,
                then visit your <Link to="/account">account page</Link> to
                resend it. Still stuck? Email{' '}
                <a href="mailto:jesse@learndjangoreact.com">jesse@learndjangoreact.com</a>.
              </div>

              <div style={{ marginTop: '32px', display: 'flex', gap: '12px' }}>
                <Link to="/account" className="btn btn-medium btn-blue">
                  Go to my account
                </Link>
                <Link to="/tutorial" className="btn btn-medium">
                  Open the tutorial
                </Link>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }
}
