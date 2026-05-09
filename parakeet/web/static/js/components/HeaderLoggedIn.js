import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { store } from '../store';
import { Default, Mobile } from "./Utilities/Breakpoints";
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock';

const AccountModal = lazy(() => import('./AccountModal'));
const UpgradeModal = lazy(() => import('./UpgradeModal'));

const renderLoader = () => '';

const CyanLogo = () => (
  <svg width="32" height="32" viewBox="0 0 128 128" style={{display: 'block'}}>
    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <g>
        <path d="M44.2270197,-1.78682453e-15 L83.7729803,1.78682453e-15 C99.1516786,-1.03819651e-15 104.728366,1.60124179 110.350588,4.60803914 C115.972811,7.61483649 120.385164,12.0271894 123.391961,17.6494116 C126.398758,23.2716338 128,28.8483214 128,44.2270197 L128,83.7729803 C128,99.1516786 126.398758,104.728366 123.391961,110.350588 C120.385164,115.972811 115.972811,120.385164 110.350588,123.391961 C104.728366,126.398758 99.1516786,128 83.7729803,128 L44.2270197,128 C28.8483214,128 23.2716338,126.398758 17.6494116,123.391961 C12.0271894,120.385164 7.61483649,115.972811 4.60803914,110.350588 C1.60124179,104.728366 6.92131006e-16,99.1516786 -1.19121635e-15,83.7729803 L1.19121635e-15,44.2270197 C-6.92131006e-16,28.8483214 1.60124179,23.2716338 4.60803914,17.6494116 C7.61483649,12.0271894 12.0271894,7.61483649 17.6494116,4.60803914 C23.2716338,1.60124179 28.8483214,1.03819651e-15 44.2270197,-1.78682453e-15 Z" fill="#0065FF"></path>
        <path d="M49.0287903,48.7337932 L33.7736601,64.0063191 L49.0287903,79.278845 C51.1458718,81.3874857 51.1458718,84.8123599 49.0287903,86.9208455 C46.9225513,89.0263848 43.5125756,89.0263848 41.4063367,86.9208455 L22.3296792,67.8193333 C20.2234403,65.7137939 20.2234403,62.2997747 22.3296792,60.1881876 L41.4063367,41.0897768 C43.5125756,38.9702812 46.9225513,38.9702812 49.0287903,41.0897768 C51.1458718,43.2013638 51.1458718,46.626238 49.0287903,48.7348787 L49.0287903,48.7337932 Z M105.922644,60.1260046 L86.9079441,41.0896217 C84.8017051,38.9701261 81.4025719,38.9701261 79.2940096,41.0896217 C77.1877706,43.1872525 77.1877706,46.6012717 79.2940096,48.7013836 L94.5062343,63.9309551 L79.2940096,79.1605266 C77.1877706,81.2691674 77.1877706,84.6721767 79.2940096,86.7831434 C81.4002485,88.8886827 84.7993817,88.8886827 86.9079441,86.7831434 L105.922644,67.7328042 C108.025785,65.6381198 108.025785,62.2265817 105.922644,60.1264698 L105.922644,60.1260046 Z M68.4028428,39.8413089 C65.4484083,39.3227861 62.6426712,41.293275 62.124863,44.2511872 L55.5298165,81.6540509 C55.0118843,84.6118545 56.9801288,87.4207909 59.9346719,87.9391896 C62.8782639,88.4686138 65.6838461,86.4981249 66.2126517,83.5403213 L72.7991791,46.1266027 C73.3140753,43.1790338 71.3464504,40.3708726 68.4028428,39.841464 L68.4028428,39.8413089 Z" fill="#FFF" fillRule="nonzero"></path>
      </g>
    </g>
  </svg>
);

const GitHubIcon = () => (
  <svg height="28" viewBox="0 0 16 16" version="1.1" width="28">
    <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" fill="white"></path>
  </svg>
);

const HeaderLoggedIn = ({ transparent }) => {
  const loggedInUserProfile = store.getState().login.user.profile;
  const navigate = useNavigate();

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showAccountModal, setShowAccountModal] = useState(false);
  const [showHamburgerMenu, setShowHamburgerMenu] = useState(false);

  const toggleHamburgerMenu = (event) => {
    event.preventDefault();
    setShowHamburgerMenu(!showHamburgerMenu);
    if (!showHamburgerMenu) {
      document.body.classList.remove('hamburger-menu-close');
      document.body.classList.add('hamburger-menu-open');
      disableBodyScroll(document.body);
    } else {
      document.body.classList.remove('hamburger-menu-open');
      document.body.classList.add('hamburger-menu-close');
      enableBodyScroll(document.body);
      setTimeout(() => document.body.classList.remove('hamburger-menu-close'), 300);
    }
  };

  const navTo = (path) => (event) => {
    event.preventDefault();
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
    navigate(path);
  };

  const handleOpenUpgradeModal = (event) => {
    event.preventDefault();
    setShowUpgradeModal(true);
  };
  const handleCloseUpgradeModal = (event) => {
    if (event) event.preventDefault();
    setShowUpgradeModal(false);
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
  };
  const handleOpenAccountModal = (event) => {
    event.preventDefault();
    setShowAccountModal(true);
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
  };
  const handleCloseAccountModal = (event) => {
    if (event) event.preventDefault();
    setShowAccountModal(false);
  };

  useEffect(() => () => {
    return () => clearAllBodyScrollLocks();
  }, []);

  return (
    <>
      <div className={!transparent ? "header" : "header transparent"}>
        <div className="container">
          <Default>
            <Link className="header-icon" to="/" style={{display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none'}}>
              <CyanLogo />
              <span style={{fontWeight: 700, fontSize: '18px', color: '#fff', letterSpacing: '-0.02em'}}>Cyantype</span>
            </Link>
            <div className="menu-left"></div>
            <div className="menu-right">
              <Link to="/features" className="menu-link menu-link-text">Features</Link>
              {!loggedInUserProfile.is_pro &&
                <Link to="/pricing" className="menu-link menu-link-text">Pricing</Link>
              }
              <Link to="/docs" className="menu-link menu-link-text">Docs</Link>
              {!loggedInUserProfile.is_pro &&
                <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="menu-link menu-link-button">
                  Upgrade
                </a>
              }
              {loggedInUserProfile.is_pro &&
                <Link to="/account" className="menu-link menu-link-text">Account</Link>
              }
              <a className="menu-link-github" href="https://github.com/jfornear/dispatch" rel="noopener noreferrer" target="_blank">
                <GitHubIcon />
              </a>
            </div>
          </Default>
          <Mobile>
            <a onClick={navTo('/')} role="button" nohref="true" className="header-icon" style={{display: 'flex', alignItems: 'center', gap: '8px'}}>
              <CyanLogo />
              <span style={{fontWeight: 700, fontSize: '16px', color: '#fff', letterSpacing: '-0.02em'}}>Cyantype</span>
            </a>
            <div className="menu-right">
              <a onClick={toggleHamburgerMenu} role="button" nohref="true" className="hamburger-menu-button">
                <span className="hamburger-menu-lines">
                  <span className="hamburger-menu-line1"></span>
                  <span className="hamburger-menu-line2"></span>
                  <span className="hamburger-menu-line3"></span>
                </span>
              </a>
              <div className="hamburger-menu">
                <a onClick={navTo('/features')} role="button" nohref="true" className="hamburger-menu-link">Features</a>
                <a onClick={navTo('/docs')} role="button" nohref="true" className="hamburger-menu-link">Docs</a>
                {!loggedInUserProfile.is_pro &&
                  <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="hamburger-menu-link">Upgrade</a>
                }
                {loggedInUserProfile.is_pro &&
                  <a onClick={navTo('/account')} role="button" nohref="true" className="hamburger-menu-link">Account</a>
                }
                <a className="hamburger-menu-link hamburger-menu-github" href="https://github.com/jfornear/dispatch" rel="noopener noreferrer" target="_blank">
                  <GitHubIcon />
                </a>
              </div>
            </div>
          </Mobile>
        </div>
      </div>
      <Suspense fallback={renderLoader()}>
        <UpgradeModal
          showUpgradeModal={showUpgradeModal}
          closeUpgradeModal={handleCloseUpgradeModal}
          openUpgradeModal={handleOpenUpgradeModal}
        />
      </Suspense>
      <Suspense fallback={renderLoader()}>
        <AccountModal
          showAccountModal={showAccountModal}
          closeAccountModal={handleCloseAccountModal}
          openAccountModal={handleOpenAccountModal}
        />
      </Suspense>
    </>
  );
};

export default HeaderLoggedIn;
