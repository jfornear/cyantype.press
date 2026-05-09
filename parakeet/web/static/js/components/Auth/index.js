import React from 'react';
import { connect } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { Navigate } from 'react-router';
import Home from '../Home';
import AuthProvider from './AuthProvider';
import LoginPage from './LoginPage';
import LogoutPage from './LogoutPage';
import SignUpPage from './SignUpPage';
import ForgotPasswordPage from './ForgotPasswordPage';
import ResetPasswordPage from './ResetPasswordPage';
import StripeSuccessPage from './StripeSuccessPage';

import {
  logIn,
  logOut,
  forgotPassword,
  resetPassword,
} from '../../store/login/actions';

const Auth = ({ loggedIn, logIn, logOut, forgotPassword, resetPassword, children, loginPage, logoutPage, signupPage, completeProfilePage, forgotPasswordPage, resetPasswordPage, homePage, accountPage, authProvider, stripeSuccessPage }) => {
  if (!loggedIn && homePage) {
    // not loggedIn and /
    return <Home onSignUpSuccess={logIn} onLoginSuccess={logIn} />;
  } else if (!loggedIn && loginPage) {
    // not loggedIn and /login
    return <LoginPage onSignUpSuccess={logIn} onLoginSuccess={logIn} />;
  } else if (!loggedIn && accountPage) {
    // not loggedIn and /login
    return <LoginPage onSignUpSuccess={logIn} onLoginSuccess={logIn} />;
  } else if (!loggedIn && authProvider) {
    // not loggedIn and /login
    return <AuthProvider onLoginSuccess={logIn} provider={authProvider} />;
  } else if (loggedIn && logoutPage) {
    // loggedIn and /logout
    return <LogoutPage onLogOutSuccess={logOut} />;
  } else if (!loggedIn && signupPage) {
    // not loggedIn and /signup
    return <SignUpPage onSignUpSuccess={logIn} onLoginSuccess={logIn} />;
  } else if (!loggedIn && forgotPasswordPage) {
    // not loggedIn and /forgot-password
    return <ForgotPasswordPage onForgotPasswordSuccess={forgotPassword} />;
  } else if (!loggedIn && resetPasswordPage) {
    // not loggedIn and /password-reset
    return <ResetPasswordPage onResetPasswordSuccess={resetPassword} />;
  } else if (loggedIn && stripeSuccessPage) {
    // not loggedIn and /success
    return <StripeSuccessPage onStripeSuccess={logIn} />;
  } else if (!loggedIn && !loginPage && !signupPage && !forgotPasswordPage && !resetPasswordPage) {
    return <Navigate to="/login" />
  } else if ((loggedIn && loginPage) || (loggedIn && resetPasswordPage)) {
    const search = useLocation().search;
    const next = new URLSearchParams(search).get('next');
    if (next) {
      const nextURL = new URL(decodeURI(next)).pathname
      return <Navigate to={nextURL ? `${nextURL}` : "/"} />
    } else {
      return <Navigate to="/" />
    }
  } else if (!loggedIn && logoutPage) {
    return <Navigate to="/logout" />
  } else if (loggedIn && signupPage) {
    return <Navigate to="/tutorial" />
  } else if (loggedIn && authProvider) {
    return <Navigate to={`/tutorial`} />
  } else {
    // loggedIn
    return children;
  }
}

function mapStateToProps(state) {
  return {
    loggedIn: state.login.loggedIn,
  };
}

const mapDispatchToProps = {
  logIn,
  logOut,
  forgotPassword,
  resetPassword,
};

export default connect(mapStateToProps, mapDispatchToProps)(Auth);
