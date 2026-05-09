import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";
import { store } from '../../store';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import BlogLoggedIn from './BlogLoggedIn';
import BlogLoggedOut from './BlogLoggedOut';

const renderLoader = () => '';

const Blog = () => {
  const loggedIn = store.getState().login.loggedIn;

  return (
    <>
      <Helmet>
        <title>Blog • Learn Django & React</title>
        <meta name="twitter:title" content="Blog • Learn Django & React" />
        <link rel="canonical" href="https://learndjangoreact.com/blog" />
      </Helmet>
      {loggedIn ?
        <>
          <HeaderLoggedIn />
          <BlogLoggedIn />
        </>
      :
        <>
          <HeaderLoggedOut />
          <BlogLoggedOut />
        </>
      }
    </>
  )
};

export default Blog;
