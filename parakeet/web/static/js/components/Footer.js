import React, { lazy, Suspense } from 'react';
import { Link } from "react-router-dom";
import { Desktop, Tablet, Mobile, Default } from "./Utilities/Breakpoints";

const renderLoader = () => '';

const Footer = ({ centered }) => {
  return (
    <>
      <Default>
        <div className="footer">
          <div className="container">
            <div className="footer-left">
              <Link className="footer-link" to="/">&copy; 2026 Learn Django & React</Link>
              <Link className="footer-link" to="/pricing">Pricing</Link>
              <Link className="footer-link" to="/privacy">Privacy</Link>
              <Link className="footer-link" to="/terms">Terms</Link>
              <Link className="footer-link" to="/refund-policy">Refunds</Link>
              <a className="footer-link" href="https://buymeacoffee.com/learndjango" target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
            </div>
            <div className="footer-right">
              <a href="https://twitter.com/jfornear" target="_blank"></a>
            </div>
          </div>
        </div>
      </Default>
      <Mobile>
        <div className="footer">
          <div className="container">
            <div className={centered ? "footer-centered" : "footer-left"}>
              <Link className="footer-link" to="/">&copy; 2026 Learn Django & React</Link>
              <Link className="footer-link" to="/pricing">Pricing</Link>
              <Link className="footer-link" to="/privacy">Privacy</Link>
              <Link className="footer-link" to="/terms">Terms</Link>
              <Link className="footer-link" to="/refund-policy">Refunds</Link>
              <a className="footer-link" href="https://buymeacoffee.com/learndjango" target="_blank" rel="noopener noreferrer">Buy me a coffee</a>
            </div>
          </div>
        </div>
      </Mobile>
    </>
  )
};

export default Footer;
