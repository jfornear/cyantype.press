import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { store } from '../store';

import HeaderLoggedIn from './HeaderLoggedIn';
import HeaderLoggedOut from './HeaderLoggedOut';
import HomeLoggedOut from './HomeLoggedOut';
import HomeLoggedIn from './HomeLoggedIn';



const renderLoader = () => '';

const Home = ({ onSignUpSuccess, onLoginSuccess }) => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Learn Django & React</title>
        <meta name="twitter:title" content="Learn Django & React" />
        <link rel="canonical" href="https://learndjangoreact.com" />
      </Helmet>
      {loggedIn ?
        <>
          <HeaderLoggedIn transparent={true} />
          <HomeLoggedIn />
        </>
      :
        <>
          <HeaderLoggedOut transparent={true} />
          <HomeLoggedOut onSignUpSuccess={onSignUpSuccess} onLoginSuccess={onLoginSuccess} />
        </>
      }
    </>
  )
}

export default Home;
