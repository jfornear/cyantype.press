import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { store } from '../../store';
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";

import DocsGettingStarted from './DocsGettingStarted';

const renderLoader = () => '';

const Docs = () => {

  return (
    <>
      <Helmet>
        <title>Docs • Learn Django & React</title>
        <meta name="twitter:title" content="Docs • Learn Django & React" />
        <link rel="canonical" href="https://learndjangoreact.com/docs" />
      </Helmet>
      <DocsGettingStarted />
    </>
  )
};

export default Docs;
