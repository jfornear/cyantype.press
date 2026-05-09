import React, { useState, lazy, Suspense } from 'react';
import { Link } from "react-router-dom";
import { store } from '../store';
import { Desktop, Tablet, Mobile, Default } from "./Utilities/Breakpoints";

const UpgradeModal = lazy(() => import('./UpgradeModal'));

const renderLoader = () => '';

const UpgradeBanner = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = store.getState().login.user.profile;

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const handleOpenUpgradeModal = (event) => {
    event.preventDefault();
    setShowUpgradeModal(true);
  }

  const handleCloseUpgradeModal = (event) => {
    event.preventDefault();
    setShowUpgradeModal(false);
  }

  return (
    <>
      <Default>
        <div className="upgrade-banner">
          <div className="container">
            <div className="upgrade-banner-text">
              <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="">
                Get the full source code — $99/year
                <svg style={{'marginLeft':'8px', 'marginRight': '-9px'}} width="10px" height="10px" viewBox="0 0 10 10">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <g transform="translate(-38.000000, -43.000000)">
                      <polyline stroke="#0179FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="41 44 45 48 41 52"></polyline>
                    </g>
                  </g>
                </svg>
              </a>{/*&nbsp;&nbsp; <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="">Upgrade to Pro</a>*/}
            </div>
          </div>
        </div>
      </Default>
      <Mobile>
        <div className="upgrade-banner">
          <div className="container">
            <div className="upgrade-banner-text">
              <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="">
                Get the source — $99/year
                <svg style={{'marginLeft':'8px', 'marginRight': '-9px'}} width="10px" height="10px" viewBox="0 0 10 10">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <g transform="translate(-38.000000, -43.000000)">
                      <polyline stroke="#0179FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="41 44 45 48 41 52"></polyline>
                    </g>
                  </g>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Mobile>
      <Suspense fallback={renderLoader()}>
        <UpgradeModal
          showUpgradeModal={showUpgradeModal}
          closeUpgradeModal={handleCloseUpgradeModal}
          openUpgradeModal={handleOpenUpgradeModal}
        />
      </Suspense>
    </>
  )
};

export default UpgradeBanner;
