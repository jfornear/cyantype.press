import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { store } from '../../store';
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";
import { useMediaQuery } from 'react-responsive';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import DocsMenu from './DocsMenu';
import EmailSubscribeForm from '../Auth/EmailSubscribeForm';
import SignUpForm from '../Auth/SignUpForm';
// import EthicalAd from '../EthicalAd';

import Footer from '../Footer';

const renderLoader = () => '';

const DocsGettingStarted = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = store.getState().login.user.profile;
  const isMobile = useMediaQuery({ maxWidth: 767 });

  return (
    <>
      <Helmet>
        <title>Getting Started • Learn Django & React</title>
        <meta name="twitter:title" content="Getting Started • Learn Django & React" />
        <link rel="canonical" href="https://learndjangoreact.com/docs/getting-started" />
      </Helmet>
      {loggedIn ?
        <HeaderLoggedIn />
      :
        <HeaderLoggedOut />
      }
      <div className="page">
        <div className="container">
          <DocsMenu />
          <div className="content">
            <div className="article">
              <h1 className="title">Getting Started</h1>
              <p className="subtitle">Everything you need to know about Django or React.</p>
              <hr />
              <section id="django-and-react" className="anchor-h2">
                <h2>Django and React for Beginners and Designers</h2>
                <p>Are you new to Django or React? This is a good place to start!</p>
              </section>
              <section id="django" className="anchor-h3">
                <h3>Django</h3>
                <p><a href="https://djangoproject.com" target="_blank">Django</a> is a high-level Python web framework that encourages rapid development and clean, pragmatic design.</p>
                <p>Learn Django from <a href="https://djangoproject.com" target="_blank">its official docs</a>.</p>
              </section>
              <section id="react" className="anchor-h3">
                <h3>React</h3>
                <p><a href="https://reactjs.org" target="_blank">React</a> is a JavaScript library for building user interfaces.</p>
                <p>Learn React from <a href="https://reactjs.org" target="_blank">its official docs</a>.</p>
                {/*<h2>Heroku</h2>
                <p><a href="https://heroku.com" target="_blank">Heroku</a> is a platform as a service based on a managed container system, with integrated data services and a powerful ecosystem, for deploying and running modern apps.</p>
                <p>Learn Heroku from <a href="https://devcenter.heroku.com/categories/python-support" target="_blank">its official docs</a>.</p>*/}
                <hr />
              </section>
              {!loggedIn &&
                <section id="join-the-community" className="anchor-h2">
                  <h2>Join the Community</h2>
                  <p><Link to="/join">Sign up for free</Link> to join the community and stay up to date with Django and React.</p>
                  <p>We also have a <a href="https://discord.gg/ebfbRyFNsU" target="_blank">public server on Discord</a> in case you need help.</p>
                </section>
              }
              {loggedIn &&
                <section id="join-the-community" className="anchor-h2">
                  <h2>Join the Community</h2>
                  <p>Thanks for joining the community! Stay up to date with Django and React.</p>
                  <p>We also have a <a href="https://discord.gg/ebfbRyFNsU" target="_blank">public server on Discord</a> in case you need help.</p>
                </section>
              }
            </div>
          </div>
        </div>
      </div>
      {/*{!isMobile && !loggedIn &&
        <EthicalAd />
      }
      {!isMobile && loggedIn && !loggedInUserProfile.is_pro &&
        <EthicalAd />
      }*/}
      <Footer />
    </>
  )
};

export default DocsGettingStarted;
