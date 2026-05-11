import React, { lazy, Suspense } from 'react';
import { Link } from "react-router-dom";
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";

import Footer from '../Footer';

const renderLoader = () => '';

const BlogLoggedOut = () => {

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

export default BlogLoggedOut;
