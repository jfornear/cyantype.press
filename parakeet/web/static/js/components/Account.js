import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { store } from '../store';
import Moment from 'react-moment';

import HeaderLoggedIn from './HeaderLoggedIn';
import Footer from './Footer';

const githubOAuthUrl = () => {
  if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
    return 'https://github.com/login/oauth/authorize?client_id=39dc60f2481754082505&scope=user:email';
  }
  return 'https://github.com/login/oauth/authorize?client_id=8c5f938e8fec9ff9a09f&scope=user:email';
};

const REPO_URL = 'https://github.com/Learn-Django-React/dispatch';

const getCookie = (name) => {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? decodeURIComponent(match[2]) : '';
};

const Account = () => {
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = loggedInUser.profile;
  const loggedInUsername = loggedInUser.username;

  const [subscription, setSubscription] = useState(null);
  const [resendStatus, setResendStatus] = useState('idle'); // idle | sending | sent | error
  const [discordUrl, setDiscordUrl] = useState(null);
  const [discordError, setDiscordError] = useState(null);
  const isPro = !!loggedInUserProfile.is_pro;
  const githubConnected = !!loggedInUserProfile.github_username;

  const openCustomerPortal = (flow) => {
    if (!loggedInUserProfile.stripe_session_id) return;
    const url =
      '/api/stripe-customer-portal/' +
      loggedInUserProfile.stripe_session_id +
      (flow ? '?flow=' + encodeURIComponent(flow) : '');
    fetch(url)
      .then((r) => r.json())
      .then((data) => {
        if (data && data.url) window.location.href = data.url;
      })
      .catch(() => {});
  };

  const handleEditBillingClick = (event) => {
    event.preventDefault();
    openCustomerPortal();
  };

  const handleCancelClick = (event) => {
    event.preventDefault();
    openCustomerPortal('cancel');
  };

  const handleGetDiscord = (event) => {
    event.preventDefault();
    fetch('/api/discord-invite/', { credentials: 'same-origin' })
      .then((r) => r.json())
      .then((data) => {
        if (data.url) {
          setDiscordUrl(data.url);
        } else {
          setDiscordError(data.message || 'Discord is not configured yet.');
        }
      })
      .catch(() => setDiscordError('Could not fetch Discord invite. Try again.'));
  };

  const handleResendInvite = (event) => {
    event.preventDefault();
    setResendStatus('sending');
    fetch('/api/resend-github-invite/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRFToken': getCookie('csrftoken'),
      },
      credentials: 'same-origin',
    })
      .then((r) => {
        if (!r.ok) throw new Error('failed');
        setResendStatus('sent');
      })
      .catch(() => setResendStatus('error'));
  };

  useEffect(() => {
    if (loggedInUserProfile.stripe_session_id) {
      fetch('/api/checkout-subscription/' + loggedInUserProfile.stripe_session_id)
        .then((r) => r.json())
        .then((data) => setSubscription(data))
        .catch(() => {});
    }
  }, [loggedInUserProfile.stripe_session_id]);

  const renewalDate =
    subscription && !subscription.cancel_at_period_end
      ? subscription.current_period_end
      : subscription && subscription.cancel_at_period_end
        ? subscription.cancel_at
        : null;

  return (
    <>
      <Helmet>
        <title>Account • Learn Django & React</title>
        <meta name="robots" content="noindex" />
        <link rel="canonical" href="https://learndjangoreact.com/account" />
      </Helmet>
      <HeaderLoggedIn />
      <div className="page">
        <div className="container">
          <div className="content">
            <div className="article" style={{ maxWidth: '640px' }}>
              <h1 className="title">Account</h1>

              {/* Subscription block */}
              <section style={{ marginBottom: '32px' }}>
                <h3>Subscription</h3>
                {isPro ? (
                  <>
                    {subscription && !subscription.cancel_at_period_end && renewalDate && (
                      <p>
                        Active. Renews on{' '}
                        <Moment unix format="LL" style={{ whiteSpace: 'nowrap' }}>
                          {renewalDate}
                        </Moment>
                        .
                      </p>
                    )}
                    {subscription && subscription.cancel_at_period_end && renewalDate && (
                      <p>
                        Canceling on{' '}
                        <Moment unix format="LL" style={{ whiteSpace: 'nowrap' }}>
                          {renewalDate}
                        </Moment>
                        . You&rsquo;ll keep access until then.
                      </p>
                    )}
                    {!subscription && <p>Loading subscription details…</p>}
                    <p>
                      <a role="button" onClick={handleEditBillingClick} style={{ cursor: 'pointer' }}>
                        Manage billing in Stripe →
                      </a>
                    </p>
                    {subscription && !subscription.cancel_at_period_end && (
                      <p style={{ fontSize: '0.875rem', color: '#555' }}>
                        <a role="button" onClick={handleCancelClick} style={{ cursor: 'pointer' }}>
                          Cancel subscription
                        </a>
                      </p>
                    )}
                  </>
                ) : (
                  <p>
                    No active subscription.{' '}
                    <Link to="/pricing">Upgrade for $99/year</Link> to get the
                    private repo and Discord access.
                  </p>
                )}
              </section>

              {/* Repo & GitHub block */}
              {isPro && (
                <section style={{ marginBottom: '32px' }}>
                  <h3>Private repo access</h3>
                  {githubConnected ? (
                    <>
                      <p>
                        GitHub: <code>{loggedInUserProfile.github_username}</code>{' '}
                        ·{' '}
                        <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                          Open the repo
                        </a>
                      </p>
                      <p style={{ fontSize: '0.875rem', color: '#555' }}>
                        Didn&rsquo;t get an invite, or accepted on the wrong
                        account?{' '}
                        <a role="button" onClick={handleResendInvite} style={{ cursor: 'pointer' }}>
                          Resend the GitHub invite
                        </a>
                        {resendStatus === 'sending' && ' · sending…'}
                        {resendStatus === 'sent' && ' · sent! check your email'}
                        {resendStatus === 'error' && ' · something went wrong, try again'}
                      </p>
                    </>
                  ) : (
                    <>
                      <p>
                        You haven&rsquo;t connected GitHub yet. Connect it so we
                        can invite you to the private repo.
                      </p>
                      <a href={githubOAuthUrl()} className="btn btn-medium btn-blue">
                        Connect GitHub
                      </a>
                    </>
                  )}
                </section>
              )}

              {isPro && (
                <section style={{ marginBottom: '32px' }}>
                  <h3>Discord community</h3>
                  {discordUrl ? (
                    <p>
                      Your invite link:{' '}
                      <a href={discordUrl} target="_blank" rel="noopener noreferrer">
                        {discordUrl}
                      </a>
                    </p>
                  ) : (
                    <p>
                      <a role="button" onClick={handleGetDiscord} style={{ cursor: 'pointer' }}>
                        Get Discord invite link
                      </a>
                      {discordError && (
                        <span style={{ color: '#a00', marginLeft: '8px', fontSize: '0.875rem' }}>
                          {discordError}
                        </span>
                      )}
                    </p>
                  )}
                </section>
              )}

              <section style={{ marginBottom: '32px' }}>
                <h3>Support</h3>
                <p>
                  Email{' '}
                  <a href="mailto:jesse@learndjangoreact.com">jesse@learndjangoreact.com</a>{' '}
                  for help, Discord invites, or anything else.
                </p>
              </section>

              <section>
                <p style={{ fontSize: '0.875rem' }}>
                  <Link to="/logout">Log out</Link>
                </p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Account;
