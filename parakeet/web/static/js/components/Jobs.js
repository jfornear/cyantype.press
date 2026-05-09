import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { Desktop, Tablet, Mobile, Default } from "./Utilities/Breakpoints";
import { store } from '../store';
import Moment from 'react-moment';
import HeaderLoggedIn from './HeaderLoggedIn';
import HeaderLoggedOut from './HeaderLoggedOut';
import EmailSubscribe from './EmailSubscribe';
import Footer from './Footer';

const renderLoader = () => '';

const Jobs = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUserProfile = store.getState().login.user.profile;
  const loggedInUsername = store.getState().login.user.username;

  return (
    <>
      <Helmet>
        <title>Jobs • Learn Django & React</title>
        <meta name="twitter:title" content="Jobs • Learn Django & React" />
        <link rel="canonical" href="https://learndjangoreact.com/account" />
      </Helmet>
      {loggedIn ?
        <>
          <HeaderLoggedIn />
        </>
      :
        <>
          <HeaderLoggedOut />
        </>
      }
      <div className="page">
        <div className="container">
          <div className="content">
            <div className="article">
              <h1 className="title">Django &amp; React jobs</h1>
              <p className="subtitle">Hand-picked job alerts by top companies only.</p>
              <hr />
              <section className="anchor-h3">
                <h2>Latest Jobs</h2>

                <p>Get free Django and React job alerts:</p>

                <EmailSubscribe />

                <p>Hiring? <a href="mailto:jesse@learndjangoreact.com">Contact us via email</a></p>
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
};

export default Jobs;
