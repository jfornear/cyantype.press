import React, { lazy, Suspense } from 'react';
import { Link } from "react-router-dom";
import { store } from '../../store';
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";

import Footer from '../Footer';

const renderLoader = () => '';

const BlogLoggedIn = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;

  return (
    <>
      <div className="page">
        <div className="container">
          <h1>Blog</h1>
        </div>
      </div>
      <Footer />
    </>
  )
};

export default BlogLoggedIn;
