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
        <title>Docs • Cyantype</title>
        <meta name="twitter:title" content="Docs • Cyantype" />
        <link rel="canonical" href="https://cyantype.press/docs" />
      </Helmet>
      <DocsGettingStarted />
    </>
  )
};

export default Docs;
