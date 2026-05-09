import React, { useState, lazy, Suspense } from 'react';
import { Link } from "react-router-dom";
import { store } from '../store';

import HeaderLoggedIn from './HeaderLoggedIn';
// import Footer from './Footer';

// const UpgradeModal = lazy(() => import('./UpgradeModal'));



const renderLoader = () => '';

const HomeLoggedIn = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = store.getState().login.user.profile;

  // const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  //
  // const handleOpenUpgradeModal = (event) => {
  //   event.preventDefault();
  //   setShowUpgradeModal(true);
  // }
  //
  // const handleCloseUpgradeModal = (event) => {
  //   event.preventDefault();
  //   setShowUpgradeModal(false);
  // }

  return (
    <>
      <div className="cover">
        <div className="container">
          <div className="cover-icon">
            <svg width="128px" height="128px" viewBox="0 0 128 128">
              <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                <g>
                  <path d="M44.2270197,-1.78682453e-15 L83.7729803,1.78682453e-15 C99.1516786,-1.03819651e-15 104.728366,1.60124179 110.350588,4.60803914 C115.972811,7.61483649 120.385164,12.0271894 123.391961,17.6494116 C126.398758,23.2716338 128,28.8483214 128,44.2270197 L128,83.7729803 C128,99.1516786 126.398758,104.728366 123.391961,110.350588 C120.385164,115.972811 115.972811,120.385164 110.350588,123.391961 C104.728366,126.398758 99.1516786,128 83.7729803,128 L44.2270197,128 C28.8483214,128 23.2716338,126.398758 17.6494116,123.391961 C12.0271894,120.385164 7.61483649,115.972811 4.60803914,110.350588 C1.60124179,104.728366 6.92131006e-16,99.1516786 -1.19121635e-15,83.7729803 L1.19121635e-15,44.2270197 C-6.92131006e-16,28.8483214 1.60124179,23.2716338 4.60803914,17.6494116 C7.61483649,12.0271894 12.0271894,7.61483649 17.6494116,4.60803914 C23.2716338,1.60124179 28.8483214,1.03819651e-15 44.2270197,-1.78682453e-15 Z" fill="#0065FF" ></path>
                  <path d="M49.0287903,48.7337932 L33.7736601,64.0063191 L49.0287903,79.278845 C51.1458718,81.3874857 51.1458718,84.8123599 49.0287903,86.9208455 C46.9225513,89.0263848 43.5125756,89.0263848 41.4063367,86.9208455 L22.3296792,67.8193333 C20.2234403,65.7137939 20.2234403,62.2997747 22.3296792,60.1881876 L41.4063367,41.0897768 C43.5125756,38.9702812 46.9225513,38.9702812 49.0287903,41.0897768 C51.1458718,43.2013638 51.1458718,46.626238 49.0287903,48.7348787 L49.0287903,48.7337932 Z M105.922644,60.1260046 L86.9079441,41.0896217 C84.8017051,38.9701261 81.4025719,38.9701261 79.2940096,41.0896217 C77.1877706,43.1872525 77.1877706,46.6012717 79.2940096,48.7013836 L94.5062343,63.9309551 L79.2940096,79.1605266 C77.1877706,81.2691674 77.1877706,84.6721767 79.2940096,86.7831434 C81.4002485,88.8886827 84.7993817,88.8886827 86.9079441,86.7831434 L105.922644,67.7328042 C108.025785,65.6381198 108.025785,62.2265817 105.922644,60.1264698 L105.922644,60.1260046 Z M68.4028428,39.8413089 C65.4484083,39.3227861 62.6426712,41.293275 62.124863,44.2511872 L55.5298165,81.6540509 C55.0118843,84.6118545 56.9801288,87.4207909 59.9346719,87.9391896 C62.8782639,88.4686138 65.6838461,86.4981249 66.2126517,83.5403213 L72.7991791,46.1266027 C73.3140753,43.1790338 71.3464504,40.3708726 68.4028428,39.841464 L68.4028428,39.8413089 Z" fill="#FFF" fillRule="nonzero"></path>
                </g>
              </g>
            </svg>
          </div>
          <h1>Learn Django & React</h1>
          <p className="cover-text">Build something new with Django, React, Stripe, and SendGrid.</p>
          {/*<p className="cover-text">Build something new with Django, React, Stripe, and SendGrid. Deploy on Heroku and AWS and earn recurring revenue!</p>*/}
          <Link className="cover-button cover-button-full" to="/tutorial">Get started</Link>
          {/*{!loggedInUserProfile.is_pro ?
            <a className="cover-button" onClick={handleOpenUpgradeModal} role="button" nohref="true">
              GitHub
            </a>
          :
            <a className="cover-button" href="https://github.com/Learn-Django-React/dispatch" rel="noopener noreferrer" target="_blank">
              GitHub
            </a>
          }*/}
        </div>
      </div>
      {/*<Footer />
      {/*<Suspense fallback={renderLoader()}>
        <UpgradeModal
          showUpgradeModal={showUpgradeModal}
          closeUpgradeModal={handleCloseUpgradeModal}
          openUpgradeModal={handleOpenUpgradeModal}
        />
      </Suspense>*/}
    </>
  )
}

export default HomeLoggedIn;
