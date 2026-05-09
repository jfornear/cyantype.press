import React, { useEffect, useState, setState, lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { Desktop, Tablet, Mobile, Default } from "./Utilities/Breakpoints";

const renderLoader = () => '';

const EthicalAd = () => {
  const isProduction = process.env.NODE_ENV == 'production' ? true : false;
  const [hideAd, setHideAd] = useState(false);

  const handleHideAd = (event) => {
    event.preventDefault();
    const today = new Date()
    localStorage.setItem('hide-ea', today);
    setHideAd(true);
  }

  useEffect(() => {
    if (localStorage && localStorage.getItem('hide-ea')) {
      const firstDateIsPastDayComparedToSecond = (firstDate, secondDate) => firstDate.setHours(0,0,0,0) + (86400000 * .01) - secondDate.setHours(0,0,0,0) < 0;
      const dayLastShown = new Date(localStorage.getItem('hide-ea'));
      const today = new Date();

      if (firstDateIsPastDayComparedToSecond(dayLastShown, today)) {
        setHideAd(false);
        localStorage.removeItem('hide-ea');
      } else {
        setHideAd(true);
      }

    }
  }, []);

  return (
    <>
      {!hideAd &&
        <>
          <Helmet>
            <script async src="https://media.ethicalads.io/media/client/ethicalads.min.js"></script>
          </Helmet>
          {isProduction ?
            <div className="ea-container">
              <a role="button" nohref="true" className="ea-close" onClick={handleHideAd}>
                {/*<svg aria-hidden="true" height="12" width="12" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="m8 6.585 4.593-4.592a1 1 0 0 1 1.415 1.416L9.417 8l4.591 4.591a1 1 0 0 1-1.415 1.416L8 9.415l-4.592 4.592a1 1 0 0 1-1.416-1.416L6.584 8l-4.59-4.591a1 1 0 1 1 1.415-1.416z" fillRule="evenodd"></path></svg>*/}
                <svg width="12px" height="12px" viewBox="0 0 12 12">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <path d="M2.61289944,1.20970461 L2.70710678,1.29289322 L6,4.585 L9.29289322,1.29289322 L9.38710056,1.20970461 C9.77939176,0.904679722 10.3466228,0.932409257 10.7071068,1.29289322 C11.0976311,1.68341751 11.0976311,2.31658249 10.7071068,2.70710678 L10.7071068,2.70710678 L7.415,6 L10.7071068,9.29289322 C11.0976311,9.68341751 11.0976311,10.3165825 10.7071068,10.7071068 C10.3466228,11.0675907 9.77939176,11.0953203 9.38710056,10.7902954 L9.29289322,10.7071068 L6,7.415 L2.70710678,10.7071068 L2.61289944,10.7902954 C2.22060824,11.0953203 1.65337718,11.0675907 1.29289322,10.7071068 C0.902368927,10.3165825 0.902368927,9.68341751 1.29289322,9.29289322 L1.29289322,9.29289322 L4.585,6 L1.29289322,2.70710678 C0.902368927,2.31658249 0.902368927,1.68341751 1.29289322,1.29289322 C1.65337718,0.932409257 2.22060824,0.904679722 2.61289944,1.20970461 Z" className="svg-fill" fillRule="nonzero"></path>
                  </g>
                </svg>
              </a>
              <div className="flat" data-ea-publisher="learndjangoreactcom" data-ea-type="image" id="content"></div>
            </div>
          :
            <div className="ea-container">
              <a role="button" nohref="true" className="ea-close" onClick={handleHideAd}>
                {/*<svg aria-hidden="true" height="12" width="12" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg"><path d="m8 6.585 4.593-4.592a1 1 0 0 1 1.415 1.416L9.417 8l4.591 4.591a1 1 0 0 1-1.415 1.416L8 9.415l-4.592 4.592a1 1 0 0 1-1.416-1.416L6.584 8l-4.59-4.591a1 1 0 1 1 1.415-1.416z" fillRule="evenodd"></path></svg>*/}
                <svg width="12px" height="12px" viewBox="0 0 12 12">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <path d="M2.61289944,1.20970461 L2.70710678,1.29289322 L6,4.585 L9.29289322,1.29289322 L9.38710056,1.20970461 C9.77939176,0.904679722 10.3466228,0.932409257 10.7071068,1.29289322 C11.0976311,1.68341751 11.0976311,2.31658249 10.7071068,2.70710678 L10.7071068,2.70710678 L7.415,6 L10.7071068,9.29289322 C11.0976311,9.68341751 11.0976311,10.3165825 10.7071068,10.7071068 C10.3466228,11.0675907 9.77939176,11.0953203 9.38710056,10.7902954 L9.29289322,10.7071068 L6,7.415 L2.70710678,10.7071068 L2.61289944,10.7902954 C2.22060824,11.0953203 1.65337718,11.0675907 1.29289322,10.7071068 C0.902368927,10.3165825 0.902368927,9.68341751 1.29289322,9.29289322 L1.29289322,9.29289322 L4.585,6 L1.29289322,2.70710678 C0.902368927,2.31658249 0.902368927,1.68341751 1.29289322,1.29289322 C1.65337718,0.932409257 2.22060824,0.904679722 2.61289944,1.20970461 Z" className="svg-fill" fillRule="nonzero"></path>
                  </g>
                </svg>
              </a>
              <div className="flat" data-ea-publisher="learndjangoreactcom" data-ea-type="image" id="development"></div>
            </div>
          }
        </>
      }
    </>
  )
};

export default EthicalAd;
