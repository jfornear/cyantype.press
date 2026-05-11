import React from 'react';
import { Link } from "react-router-dom";
import { Default, Mobile } from "./Utilities/Breakpoints";

const Footer = ({ centered }) => {
  return (
    <>
      <Default>
        <div className="footer">
          <div className="container">
            <div className="footer-left">
              <Link className="footer-link" to="/">&copy; 2026 Cyantype</Link>
              <Link className="footer-link" to="/pricing">Pricing</Link>
              <Link className="footer-link" to="/docs">Docs</Link>
              <Link className="footer-link" to="/privacy">Privacy</Link>
              <Link className="footer-link" to="/terms">Terms</Link>
              <Link className="footer-link" to="/refund-policy">Refunds</Link>
            </div>
            <div className="footer-right">
              <a
                className="footer-link"
                href="https://github.com/jfornear/cyantype.press"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </Default>
      <Mobile>
        <div className="footer">
          <div className="container">
            <div className={centered ? "footer-centered" : "footer-left"}>
              <Link className="footer-link" to="/">&copy; 2026 Cyantype</Link>
              <Link className="footer-link" to="/pricing">Pricing</Link>
              <Link className="footer-link" to="/docs">Docs</Link>
              <Link className="footer-link" to="/privacy">Privacy</Link>
              <Link className="footer-link" to="/terms">Terms</Link>
              <Link className="footer-link" to="/refund-policy">Refunds</Link>
            </div>
          </div>
        </div>
      </Mobile>
    </>
  );
};

export default Footer;
