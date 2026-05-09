import React, { useEffect, useState, lazy, Suspense } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { store } from '../store';
import { Desktop, Tablet, Mobile, Default } from "./Utilities/Breakpoints";
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock';

// import UpgradeBanner from './UpgradeBanner';

const AccountModal = lazy(() => import('./AccountModal'));
const UpgradeModal = lazy(() => import('./UpgradeModal'));

const renderLoader = () => '';

const HeaderLoggedIn = ({ transparent }) => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = store.getState().login.user.profile;
  const avatar = loggedInUser.profile.avatar;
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
      setTimeout(function () {
        document.body.classList.remove('hamburger-menu-close');
      }, 300);
    }
    return false;
  }

  const navHome = (event) => {
    event.preventDefault();
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
    navigate(`/`);
  }

  const navTutorial = (event) => {
    event.preventDefault();
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
    navigate(`/tutorial`);
  }

  const navDocs = (event) => {
    event.preventDefault();
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
    navigate(`/docs/getting-started`);
  }

  const navJobs = (event) => {
    event.preventDefault();
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
    navigate(`/jobs`);
  }

  const navAccount = (event) => {
    event.preventDefault();
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
    navigate(`/account`);
  }

  const handleOpenUpgradeModal = (event) => {
    event.preventDefault();
    setShowUpgradeModal(true);
  }

  const handleCloseUpgradeModal = (event) => {
    event.preventDefault();
    setShowUpgradeModal(false);
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
  }

  const handleOpenAccountModal = (event) => {
    event.preventDefault();
    setShowAccountModal(true);
    setShowHamburgerMenu(false);
    document.body.classList.remove('hamburger-menu-open');
    enableBodyScroll(document.body);
  }

  const handleCloseAccountModal = (event) => {
    event.preventDefault();
    setShowAccountModal(false);
  }

  useEffect(() => () => {
    // returned function will be called on component unmount
    return () => {
      clearAllBodyScrollLocks();
    }
  }, []);

  return (
    <>
      {/*<div className={!loggedInUserProfile.is_pro ? "header has-banner" : "header"}>*/}
      <div className={!transparent ? "header" : "header transparent"}>
        <div className="container">
          <Default>
            <Link className="header-icon" to="/">
              <svg width="128px" height="128px" viewBox="0 0 128 128">
                <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <g>
                    <path d="M44.2270197,-1.78682453e-15 L83.7729803,1.78682453e-15 C99.1516786,-1.03819651e-15 104.728366,1.60124179 110.350588,4.60803914 C115.972811,7.61483649 120.385164,12.0271894 123.391961,17.6494116 C126.398758,23.2716338 128,28.8483214 128,44.2270197 L128,83.7729803 C128,99.1516786 126.398758,104.728366 123.391961,110.350588 C120.385164,115.972811 115.972811,120.385164 110.350588,123.391961 C104.728366,126.398758 99.1516786,128 83.7729803,128 L44.2270197,128 C28.8483214,128 23.2716338,126.398758 17.6494116,123.391961 C12.0271894,120.385164 7.61483649,115.972811 4.60803914,110.350588 C1.60124179,104.728366 6.92131006e-16,99.1516786 -1.19121635e-15,83.7729803 L1.19121635e-15,44.2270197 C-6.92131006e-16,28.8483214 1.60124179,23.2716338 4.60803914,17.6494116 C7.61483649,12.0271894 12.0271894,7.61483649 17.6494116,4.60803914 C23.2716338,1.60124179 28.8483214,1.03819651e-15 44.2270197,-1.78682453e-15 Z" fill="#0065FF" ></path>
                    <path d="M49.0287903,48.7337932 L33.7736601,64.0063191 L49.0287903,79.278845 C51.1458718,81.3874857 51.1458718,84.8123599 49.0287903,86.9208455 C46.9225513,89.0263848 43.5125756,89.0263848 41.4063367,86.9208455 L22.3296792,67.8193333 C20.2234403,65.7137939 20.2234403,62.2997747 22.3296792,60.1881876 L41.4063367,41.0897768 C43.5125756,38.9702812 46.9225513,38.9702812 49.0287903,41.0897768 C51.1458718,43.2013638 51.1458718,46.626238 49.0287903,48.7348787 L49.0287903,48.7337932 Z M105.922644,60.1260046 L86.9079441,41.0896217 C84.8017051,38.9701261 81.4025719,38.9701261 79.2940096,41.0896217 C77.1877706,43.1872525 77.1877706,46.6012717 79.2940096,48.7013836 L94.5062343,63.9309551 L79.2940096,79.1605266 C77.1877706,81.2691674 77.1877706,84.6721767 79.2940096,86.7831434 C81.4002485,88.8886827 84.7993817,88.8886827 86.9079441,86.7831434 L105.922644,67.7328042 C108.025785,65.6381198 108.025785,62.2265817 105.922644,60.1264698 L105.922644,60.1260046 Z M68.4028428,39.8413089 C65.4484083,39.3227861 62.6426712,41.293275 62.124863,44.2511872 L55.5298165,81.6540509 C55.0118843,84.6118545 56.9801288,87.4207909 59.9346719,87.9391896 C62.8782639,88.4686138 65.6838461,86.4981249 66.2126517,83.5403213 L72.7991791,46.1266027 C73.3140753,43.1790338 71.3464504,40.3708726 68.4028428,39.841464 L68.4028428,39.8413089 Z" fill="#FFF" fillRule="nonzero"></path>
                  </g>
                </g>
              </svg>
            </Link>
            <div className="menu-left">

            </div>
            <div className="menu-right">
              <Link to="/tutorial" className="menu-link menu-link-text">Tutorial</Link>
              {!loggedInUserProfile.is_pro &&
                <Link to="/pricing" className="menu-link menu-link-text">Pricing</Link>
              }
              <Link to="/docs/getting-started" className="menu-link menu-link-text">Docs</Link>
              <Link to="/jobs" className="menu-link menu-link-text">Jobs</Link>
              {/*{!loggedInUserProfile.is_pro ?
                <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="menu-link menu-link-text">Upgrade</a>
              :
                <a onClick={handleOpenAccountModal} role="button" nohref="true" className="menu-link menu-link-text">Account</a>
              }*/}
              {!loggedInUserProfile.is_pro &&
                <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="menu-link menu-link-text">
                  Upgrade
                  <svg style={{'marginLeft':'8px'}} width="10px" height="10px" viewBox="0 0 10 10">
                    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                      <g transform="translate(-38.000000, -43.000000)">
                        <polyline stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="41 44 45 48 41 52"></polyline>
                      </g>
                    </g>
                  </svg>
                </a>
              }
              {loggedInUserProfile.is_pro &&
                <Link to="/account" className="menu-link menu-link-text">Account</Link>
              }
              {/*{!loggedInUserProfile.is_pro ?
                <a className="menu-link-github" onClick={handleOpenUpgradeModal} role="button" nohref="true">
                  <svg height="32" viewBox="0 0 16 16" version="1.1" width="32">
                    <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                </a>
              :
                <a className="menu-link-github" href="https://github.com/Learn-Django-React/dispatch" rel="noopener noreferrer" target="_blank">
                  <svg height="32" viewBox="0 0 16 16" version="1.1" width="32">
                    <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                </a>
              }*/}
              <a className="menu-link-github" href="https://github.com/Learn-Django-React" rel="noopener noreferrer" target="_blank">
                <svg height="32" viewBox="0 0 16 16" version="1.1" width="32">
                  <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                </svg>
              </a>
              {/*<a className="discord" href="https://discord.gg/ebfbRyFNsU" rel="noopener noreferrer" target="_blank">
            <svg width="32px" height="25px" viewBox="0 0 32 25">
              <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                <g fill="#FFFFFF" fillRule="nonzero">
                  <path d="M27.0893521,2.20745915 C25.0497803,1.2716169 22.8626479,0.582129577 20.5758648,0.187231549 C20.5342197,0.179610141 20.4926197,0.198656451 20.4711662,0.236749972 C20.1898817,0.73703662 19.8783099,1.38970141 19.6601239,1.90269296 C17.2005408,1.53446761 14.7535775,1.53446761 12.3444282,1.90269296 C12.1261972,1.37829859 11.8033127,0.73703662 11.5207662,0.236749972 C11.4993127,0.199927437 11.4577127,0.180881127 11.4160676,0.187231549 C9.13054648,0.580867606 6.94341408,1.27035493 4.90258028,2.20745915 C4.88491268,2.21507606 4.86976901,2.22778592 4.85971831,2.24428169 C0.711188732,8.44209577 -0.42526693,14.4875718 0.132240225,20.4580958 C0.134762817,20.4873014 0.151159887,20.5152451 0.173864113,20.5330028 C2.91094535,22.5430535 5.56227606,23.7633352 8.16437183,24.572169 C8.2060169,24.5848789 8.25014085,24.5696451 8.27664225,24.5353465 C8.89216901,23.6947831 9.44085634,22.8084732 9.91130141,21.8764169 C9.93906479,21.8218366 9.91256338,21.7570704 9.85581972,21.7354817 C8.98550986,21.4053408 8.1568,21.0028169 7.35963944,20.5457127 C7.29658592,20.5088901 7.29153803,20.4187042 7.34954366,20.3755268 C7.51729577,20.2498254 7.68509296,20.119031 7.84527324,19.9869746 C7.87425352,19.962862 7.91463662,19.957769 7.94870986,19.9730028 C13.1857127,22.3640338 18.8553915,22.3640338 24.0306028,19.9730028 C24.0646761,19.956507 24.1050592,19.9616 24.1353014,19.9857127 C24.2955268,20.117769 24.4632789,20.2498254 24.632293,20.3755268 C24.6902986,20.4187042 24.6865127,20.5088901 24.6234592,20.5457127 C23.8262986,21.0116958 22.9975887,21.4053408 22.1260169,21.7342197 C22.0692732,21.7558085 22.0440338,21.8218366 22.0717972,21.8764169 C22.552338,22.8071662 23.1010254,23.6934761 23.7051944,24.5340845 C23.7304338,24.5696451 23.7758197,24.5848789 23.8174648,24.572169 C26.4321803,23.7633352 29.083493,22.5430535 31.8205746,20.5330028 C31.8445521,20.5152451 31.8596958,20.4885634 31.8622197,20.4593577 C32.5294423,13.5567775 30.7446535,7.56087887 27.1309521,2.24554366 C27.1221183,2.22778592 27.1070197,2.21507606 27.0893521,2.20745915 Z M10.6933634,16.8226704 C9.11666479,16.8226704 7.81750986,15.3751437 7.81750986,13.597431 C7.81750986,11.8197183 9.09147042,10.3721915 10.6933634,10.3721915 C12.307831,10.3721915 13.5944113,11.8324282 13.5691718,13.597431 C13.5691718,15.3751437 12.2952113,16.8226704 10.6933634,16.8226704 Z M21.3263324,16.8226704 C19.7496789,16.8226704 18.4505239,15.3751437 18.4505239,13.597431 C18.4505239,11.8197183 19.7244394,10.3721915 21.3263324,10.3721915 C22.9408451,10.3721915 24.2273803,11.8324282 24.2021859,13.597431 C24.2021859,15.3751437 22.9408451,16.8226704 21.3263324,16.8226704 Z"></path>
                </g>
              </g>
            </svg>
          </a>*/}
            </div>
          </Default>
          <Mobile>
            {window.location.pathname === `/` ?
              <a onClick={toggleHamburgerMenu} role="button" nohref="true"  className="header-icon">
                <svg width="128px" height="128px" viewBox="0 0 128 128">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <g>
                      <path d="M44.2270197,-1.78682453e-15 L83.7729803,1.78682453e-15 C99.1516786,-1.03819651e-15 104.728366,1.60124179 110.350588,4.60803914 C115.972811,7.61483649 120.385164,12.0271894 123.391961,17.6494116 C126.398758,23.2716338 128,28.8483214 128,44.2270197 L128,83.7729803 C128,99.1516786 126.398758,104.728366 123.391961,110.350588 C120.385164,115.972811 115.972811,120.385164 110.350588,123.391961 C104.728366,126.398758 99.1516786,128 83.7729803,128 L44.2270197,128 C28.8483214,128 23.2716338,126.398758 17.6494116,123.391961 C12.0271894,120.385164 7.61483649,115.972811 4.60803914,110.350588 C1.60124179,104.728366 6.92131006e-16,99.1516786 -1.19121635e-15,83.7729803 L1.19121635e-15,44.2270197 C-6.92131006e-16,28.8483214 1.60124179,23.2716338 4.60803914,17.6494116 C7.61483649,12.0271894 12.0271894,7.61483649 17.6494116,4.60803914 C23.2716338,1.60124179 28.8483214,1.03819651e-15 44.2270197,-1.78682453e-15 Z" fill="#0065FF" ></path>
                      <path d="M49.0287903,48.7337932 L33.7736601,64.0063191 L49.0287903,79.278845 C51.1458718,81.3874857 51.1458718,84.8123599 49.0287903,86.9208455 C46.9225513,89.0263848 43.5125756,89.0263848 41.4063367,86.9208455 L22.3296792,67.8193333 C20.2234403,65.7137939 20.2234403,62.2997747 22.3296792,60.1881876 L41.4063367,41.0897768 C43.5125756,38.9702812 46.9225513,38.9702812 49.0287903,41.0897768 C51.1458718,43.2013638 51.1458718,46.626238 49.0287903,48.7348787 L49.0287903,48.7337932 Z M105.922644,60.1260046 L86.9079441,41.0896217 C84.8017051,38.9701261 81.4025719,38.9701261 79.2940096,41.0896217 C77.1877706,43.1872525 77.1877706,46.6012717 79.2940096,48.7013836 L94.5062343,63.9309551 L79.2940096,79.1605266 C77.1877706,81.2691674 77.1877706,84.6721767 79.2940096,86.7831434 C81.4002485,88.8886827 84.7993817,88.8886827 86.9079441,86.7831434 L105.922644,67.7328042 C108.025785,65.6381198 108.025785,62.2265817 105.922644,60.1264698 L105.922644,60.1260046 Z M68.4028428,39.8413089 C65.4484083,39.3227861 62.6426712,41.293275 62.124863,44.2511872 L55.5298165,81.6540509 C55.0118843,84.6118545 56.9801288,87.4207909 59.9346719,87.9391896 C62.8782639,88.4686138 65.6838461,86.4981249 66.2126517,83.5403213 L72.7991791,46.1266027 C73.3140753,43.1790338 71.3464504,40.3708726 68.4028428,39.841464 L68.4028428,39.8413089 Z" fill="#FFF" fillRule="nonzero"></path>
                    </g>
                  </g>
                </svg>
              </a>
            :
              <a onClick={navHome} role="button" nohref="true"  className="header-icon">
                <svg width="128px" height="128px" viewBox="0 0 128 128">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <g>
                      <path d="M44.2270197,-1.78682453e-15 L83.7729803,1.78682453e-15 C99.1516786,-1.03819651e-15 104.728366,1.60124179 110.350588,4.60803914 C115.972811,7.61483649 120.385164,12.0271894 123.391961,17.6494116 C126.398758,23.2716338 128,28.8483214 128,44.2270197 L128,83.7729803 C128,99.1516786 126.398758,104.728366 123.391961,110.350588 C120.385164,115.972811 115.972811,120.385164 110.350588,123.391961 C104.728366,126.398758 99.1516786,128 83.7729803,128 L44.2270197,128 C28.8483214,128 23.2716338,126.398758 17.6494116,123.391961 C12.0271894,120.385164 7.61483649,115.972811 4.60803914,110.350588 C1.60124179,104.728366 6.92131006e-16,99.1516786 -1.19121635e-15,83.7729803 L1.19121635e-15,44.2270197 C-6.92131006e-16,28.8483214 1.60124179,23.2716338 4.60803914,17.6494116 C7.61483649,12.0271894 12.0271894,7.61483649 17.6494116,4.60803914 C23.2716338,1.60124179 28.8483214,1.03819651e-15 44.2270197,-1.78682453e-15 Z" fill="#0065FF" ></path>
                      <path d="M49.0287903,48.7337932 L33.7736601,64.0063191 L49.0287903,79.278845 C51.1458718,81.3874857 51.1458718,84.8123599 49.0287903,86.9208455 C46.9225513,89.0263848 43.5125756,89.0263848 41.4063367,86.9208455 L22.3296792,67.8193333 C20.2234403,65.7137939 20.2234403,62.2997747 22.3296792,60.1881876 L41.4063367,41.0897768 C43.5125756,38.9702812 46.9225513,38.9702812 49.0287903,41.0897768 C51.1458718,43.2013638 51.1458718,46.626238 49.0287903,48.7348787 L49.0287903,48.7337932 Z M105.922644,60.1260046 L86.9079441,41.0896217 C84.8017051,38.9701261 81.4025719,38.9701261 79.2940096,41.0896217 C77.1877706,43.1872525 77.1877706,46.6012717 79.2940096,48.7013836 L94.5062343,63.9309551 L79.2940096,79.1605266 C77.1877706,81.2691674 77.1877706,84.6721767 79.2940096,86.7831434 C81.4002485,88.8886827 84.7993817,88.8886827 86.9079441,86.7831434 L105.922644,67.7328042 C108.025785,65.6381198 108.025785,62.2265817 105.922644,60.1264698 L105.922644,60.1260046 Z M68.4028428,39.8413089 C65.4484083,39.3227861 62.6426712,41.293275 62.124863,44.2511872 L55.5298165,81.6540509 C55.0118843,84.6118545 56.9801288,87.4207909 59.9346719,87.9391896 C62.8782639,88.4686138 65.6838461,86.4981249 66.2126517,83.5403213 L72.7991791,46.1266027 C73.3140753,43.1790338 71.3464504,40.3708726 68.4028428,39.841464 L68.4028428,39.8413089 Z" fill="#FFF" fillRule="nonzero"></path>
                    </g>
                  </g>
                </svg>
              </a>
            }
            <div className="menu-right">
              <a onClick={toggleHamburgerMenu} role="button" nohref="true" className="hamburger-menu-button">
                <span className="hamburger-menu-lines">
                  <span className="hamburger-menu-line1"></span>
                  <span className="hamburger-menu-line2"></span>
                  <span className="hamburger-menu-line3"></span>
                </span>
              </a>
              <div className="hamburger-menu">
                {window.location.pathname === `/tutorial` ?
                  <a onClick={toggleHamburgerMenu} role="button" nohref="true" className="hamburger-menu-link">Tutorial</a>
                :
                  <a onClick={navTutorial} role="button" nohref="true" className="hamburger-menu-link">Tutorial</a>
                }
                {window.location.pathname === `/docs/getting-started` ?
                  <a onClick={toggleHamburgerMenu} role="button" nohref="true" className="hamburger-menu-link">Docs</a>
                :
                  <a onClick={navDocs} role="button" nohref="true" className="hamburger-menu-link">Docs</a>
                }
                {window.location.pathname === `/jobs` ?
                  <a onClick={toggleHamburgerMenu} role="button" nohref="true" className="hamburger-menu-link">Jobs</a>
                :
                  <a onClick={navJobs} role="button" nohref="true" className="hamburger-menu-link">Jobs</a>
                }
                {!loggedInUserProfile.is_pro &&
                  <a onClick={handleOpenUpgradeModal} role="button" nohref="true" className="hamburger-menu-link">
                    Upgrade
                    <svg style={{'marginLeft':'8px'}} width="10px" height="10px" viewBox="0 0 10 10">
                      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                        <g transform="translate(-38.000000, -43.000000)">
                          <polyline stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points="41 44 45 48 41 52"></polyline>
                        </g>
                      </g>
                    </svg>
                  </a>
                }
                {loggedInUserProfile.is_pro &&
                  <>
                    {window.location.pathname === `/account` ?
                      <a onClick={toggleHamburgerMenu} role="button" nohref="true" className="hamburger-menu-link">Account</a>
                    :
                      <a onClick={navAccount} role="button" nohref="true" className="hamburger-menu-link">Account</a>
                    }
                  </>
                }
                <a className="hamburger-menu-link hamburger-menu-github" href="https://github.com/Learn-Django-React/dispatch" rel="noopener noreferrer" target="_blank">
                  <svg height="32" viewBox="0 0 16 16" version="1.1" width="32">
                    <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                  </svg>
                </a>
                {/*{!loggedInUserProfile.is_pro ?
                  <a className="hamburger-menu-link hamburger-menu-github" onClick={handleOpenUpgradeModal} role="button" nohref="true">
                    <svg height="32" viewBox="0 0 16 16" version="1.1" width="32">
                      <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                    </svg>
                  </a>
                :
                  <a className="hamburger-menu-link hamburger-menu-github" href="https://github.com/Learn-Django-React/dispatch" rel="noopener noreferrer" target="_blank">
                    <svg height="32" viewBox="0 0 16 16" version="1.1" width="32">
                      <path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"></path>
                    </svg>
                  </a>
                }*/}
              </div>
            </div>
          </Mobile>
        </div>
      </div>
      {/*{!loggedInUserProfile.is_pro &&
        <UpgradeBanner />
      }*/}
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
  )
};

export default HeaderLoggedIn;
