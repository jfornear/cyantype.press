import React, { useEffect } from 'react';
import { NavLink } from "react-router-dom";
import { useMediaQuery } from 'react-responsive';
import { Default, Mobile } from "../Utilities/Breakpoints";
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock';

const ChevronIcon = () => (
  <svg width="10px" height="6px" viewBox="0 0 10 6">
    <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
      <path d="M0.292893219,0.292893219 C0.65337718,-0.0675907428 1.22060824,-0.0953202783 1.61289944,0.209704612 L1.70710678,0.292893219 L5,3.585 L8.29289322,0.292893219 C8.65337718,-0.0675907428 9.22060824,-0.0953202783 9.61289944,0.209704612 L9.70710678,0.292893219 C10.0675907,0.65337718 10.0953203,1.22060824 9.79029539,1.61289944 L9.70710678,1.70710678 L5.70710678,5.70710678 C5.34662282,6.06759074 4.77939176,6.09532028 4.38710056,5.79029539 L4.29289322,5.70710678 L0.292893219,1.70710678 C-0.0976310729,1.31658249 -0.0976310729,0.683417511 0.292893219,0.292893219 Z" className="svg-fill" fill="#7D7C83" fillRule="nonzero"></path>
    </g>
  </svg>
);

const sections = [
  {
    id: 'setup',
    label: 'Setup',
    links: [
      { to: '/docs/getting-started', label: 'Getting started' },
      { to: '/docs/deploy-to-heroku', label: 'Deploy to Heroku' },
      { to: '/docs/configure-stripe', label: 'Configure Stripe' },
    ],
  },
  {
    id: 'configuration',
    label: 'Configuration',
    links: [
      { to: '/docs/customization', label: 'Customization' },
    ],
  },
];

const DocsMenu = () => {
  const toggleCollapse = (event, querySelector) => {
    event.preventDefault();
    const el = document.querySelector(querySelector);
    const elCol = document.querySelector(querySelector + '-collapsible');
    const expanded = el.classList.contains('sidebar-expanded');
    el.className = `sidebar-collapsible ${expanded ? 'sidebar-collapsed' : 'sidebar-expanded'}`;
    elCol.className = `sidebar-collapsible ${expanded ? 'sidebar-collapsed' : 'sidebar-expanded'}`;
  };

  const showSelectMenu = (event) => {
    event.preventDefault();
    document.getElementsByClassName('select-menu')[0].classList.add('select-menu-open');
    disableBodyScroll(document.body);
  };

  const closeSelectMenu = (event) => {
    event.preventDefault();
    document.getElementsByClassName('select-menu')[0].classList.remove('select-menu-open');
    enableBodyScroll(document.body);
  };

  useEffect(() => () => {
    return () => clearAllBodyScrollLocks();
  }, []);

  const SidebarSections = ({ onLinkClick }) => (
    <>
      {sections.map(({ id, label, links }) => (
        <React.Fragment key={id}>
          <h4 id={`sidebar-${id}`} className="sidebar-collapsible sidebar-expanded">
            <a onClick={event => toggleCollapse(event, `#sidebar-${id}`)} role="button" nohref="true">
              {label}
              <ChevronIcon />
            </a>
          </h4>
          <div id={`sidebar-${id}-collapsible`} className="sidebar-collapsible sidebar-expanded">
            <ul>
              {links.map(({ to, label: linkLabel }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    onClick={onLinkClick}
                    className={({ isActive }) => isActive ? 'active' : null}
                  >
                    <span className="active-marker"></span>
                    {linkLabel}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </React.Fragment>
      ))}
    </>
  );

  return (
    <>
      <Default>
        <div className="sidebar sidebar-docs">
          <div className="sidebar-navigation">
            <SidebarSections onLinkClick={undefined} />
          </div>
        </div>
      </Default>
      <Mobile>
        <div className="select-menu-subnav">
          <NavLink to="/docs/getting-started" onClick={showSelectMenu} role="button" className={({ isActive }) => isActive ? 'active' : 'hidden'}>
            Getting started
          </NavLink>
        </div>
        <div className="select-menu">
          <a onClick={closeSelectMenu} className="select-menu-close" role="button" nohref="true">
            <span className="hamburger-menu-lines">
              <span className="hamburger-menu-line1"></span>
              <span className="hamburger-menu-line2"></span>
              <span className="hamburger-menu-line3"></span>
            </span>
          </a>
          <SidebarSections onLinkClick={closeSelectMenu} />
        </div>
      </Mobile>
    </>
  );
};

export default DocsMenu;
