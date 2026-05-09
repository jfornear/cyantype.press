import React from 'react';
import { Link } from "react-router-dom";
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";
import TutorialSubscriptionNewsletter from './TutorialSubscriptionNewsletter';

const renderLoader = () => '';

const Tutorial = () => {

  return (
    <>
      <TutorialSubscriptionNewsletter />
    </>
  )
};

export default Tutorial;
