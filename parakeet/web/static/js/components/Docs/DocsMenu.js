import React, { useEffect } from 'react';
import { NavLink } from "react-router-dom";
import { useMediaQuery } from 'react-responsive';
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";
import { disableBodyScroll, enableBodyScroll, clearAllBodyScrollLocks } from 'body-scroll-lock';

const renderLoader = () => '';

const DocsMenu = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });

  const toggleCollapse = (event, querySelector) => {
    event.preventDefault();

    const refElement = document.querySelector( querySelector );
    const refElement2 = document.querySelector( querySelector + '-collapsible' );
    const sections = document.getElementsByClassName('sidebar-collapsible');

    if (refElement.classList.contains('sidebar-expanded')) {

      // for (let i = 0; i < sections.length; i++) {
      //   sections[i].classList.remove('sidebar-expanded');
      //   sections[i].className += ' ' + 'sidebar-collapsed';
      // }

      refElement.className = 'sidebar-collapsible sidebar-collapsed';
      refElement2.className = 'sidebar-collapsible sidebar-collapsed';
    } else {

      // for (let i = 0; i < sections.length; i++) {
      //   sections[i].classList.remove('sidebar-expanded');
      //   sections[i].className += ' ' + 'sidebar-collapsed';
      // }

      refElement.className = 'sidebar-collapsible sidebar-expanded';
      refElement2.className = 'sidebar-collapsible sidebar-expanded';
    }

  }

  const showSelectMenu = (event) => {
    event.preventDefault();
    const refElement = document.getElementsByClassName('select-menu')[0];
    refElement.classList.add('select-menu-open');
    disableBodyScroll(document.body);
  }

  const closeSelectMenu = (event) => {
    event.preventDefault();
    const refElement = document.getElementsByClassName('select-menu')[0];
    refElement.classList.remove('select-menu-open');
    enableBodyScroll(document.body);

  }

  useEffect(() => () => {
    // returned function will be called on component unmount
    return () => {
      clearAllBodyScrollLocks();
    }
  }, []);

  return (
    <>
      <Default>
        <div className="sidebar sidebar-docs">
          <div className="sidebar-navigation">
            <h4 id="sidebar-installation" className="sidebar-collapsible sidebar-expanded">
              <a onClick={event => toggleCollapse(event, '#sidebar-installation')} role="button" nohref="true">
                Installation
                <svg width="10px" height="6px" viewBox="0 0 10 6">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <path d="M0.292893219,0.292893219 C0.65337718,-0.0675907428 1.22060824,-0.0953202783 1.61289944,0.209704612 L1.70710678,0.292893219 L5,3.585 L8.29289322,0.292893219 C8.65337718,-0.0675907428 9.22060824,-0.0953202783 9.61289944,0.209704612 L9.70710678,0.292893219 C10.0675907,0.65337718 10.0953203,1.22060824 9.79029539,1.61289944 L9.70710678,1.70710678 L5.70710678,5.70710678 C5.34662282,6.06759074 4.77939176,6.09532028 4.38710056,5.79029539 L4.29289322,5.70710678 L0.292893219,1.70710678 C-0.0976310729,1.31658249 -0.0976310729,0.683417511 0.292893219,0.292893219 Z" className="svg-fill" fill="#7D7C83" fillRule="nonzero"></path>
                  </g>
                </svg>
              </a>
            </h4>
            <div id="sidebar-installation-collapsible" className="sidebar-collapsible sidebar-expanded">
              <ul>
                <li>
                  <NavLink to="/docs/getting-started" className={({ isActive }) => isActive ?  "active" : null}>
                    <span className="active-marker"></span>
                    Getting Started
                  </NavLink>
                </li>

              </ul>
            </div>
            <h4 id="sidebar-optimization" className="sidebar-collapsible sidebar-expanded">
              <a onClick={event => toggleCollapse(event, '#sidebar-optimization')} role="button" nohref="true">
                Optimization
                <svg width="10px" height="6px" viewBox="0 0 10 6">
                  <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                    <path d="M0.292893219,0.292893219 C0.65337718,-0.0675907428 1.22060824,-0.0953202783 1.61289944,0.209704612 L1.70710678,0.292893219 L5,3.585 L8.29289322,0.292893219 C8.65337718,-0.0675907428 9.22060824,-0.0953202783 9.61289944,0.209704612 L9.70710678,0.292893219 C10.0675907,0.65337718 10.0953203,1.22060824 9.79029539,1.61289944 L9.70710678,1.70710678 L5.70710678,5.70710678 C5.34662282,6.06759074 4.77939176,6.09532028 4.38710056,5.79029539 L4.29289322,5.70710678 L0.292893219,1.70710678 C-0.0976310729,1.31658249 -0.0976310729,0.683417511 0.292893219,0.292893219 Z" className="svg-fill" fill="#7D7C83" fillRule="nonzero"></path>
                  </g>
                </svg>
              </a>
            </h4>
            <div id="sidebar-optimization-collapsible" className="sidebar-collapsible sidebar-expanded">
              <ul>
                <li>
                  <NavLink to="/docs/add-google-analytics" className={({ isActive }) => isActive ?  "active" : null}>
                    <span className="active-marker"></span>
                    Add Google Analytics
                  </NavLink>
                </li>

              </ul>
            </div>

          </div>
        </div>
      </Default>
      <Mobile>
        <div className="select-menu-subnav">
          <NavLink to="/docs/getting-started" onClick={showSelectMenu} role="button" className={({ isActive }) => isActive ?  "active" : "hidden"}>
            Getting Started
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
          <h4 id="sidebar-installation" className="sidebar-collapsible sidebar-expanded">
            <a onClick={event => toggleCollapse(event, '#sidebar-installation')} role="button" nohref="true">
              Installation
              <svg width="10px" height="6px" viewBox="0 0 10 6">
                <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <path d="M0.292893219,0.292893219 C0.65337718,-0.0675907428 1.22060824,-0.0953202783 1.61289944,0.209704612 L1.70710678,0.292893219 L5,3.585 L8.29289322,0.292893219 C8.65337718,-0.0675907428 9.22060824,-0.0953202783 9.61289944,0.209704612 L9.70710678,0.292893219 C10.0675907,0.65337718 10.0953203,1.22060824 9.79029539,1.61289944 L9.70710678,1.70710678 L5.70710678,5.70710678 C5.34662282,6.06759074 4.77939176,6.09532028 4.38710056,5.79029539 L4.29289322,5.70710678 L0.292893219,1.70710678 C-0.0976310729,1.31658249 -0.0976310729,0.683417511 0.292893219,0.292893219 Z" className="svg-fill" fill="#7D7C83" fillRule="nonzero"></path>
                </g>
              </svg>
            </a>
          </h4>
          <div id="sidebar-installation-collapsible" className="sidebar-collapsible sidebar-expanded">
            <ul>
              <li>
                <NavLink onClick={(event, { isActive }) => {isActive && event.preventDefault();closeSelectMenu}} to="/docs/getting-started" className={({ isActive }) => isActive ?  "active" : "hidden"}>
                  Getting Started
                </NavLink>
              </li>
              {/*<li>
                <NavLink onClick={(event, { isActive }) => {isActive && event.preventDefault();closeSelectMenu}} to="/docs/test" className={({ isActive }) => isActive ?  "active" : "hidden"}>
                  Test
                </NavLink>
              </li>*/}
            </ul>
          </div>
          <h4 id="sidebar-optimization" className="sidebar-collapsible sidebar-expanded">
            <a onClick={event => toggleCollapse(event, '#sidebar-optimization')} role="button" nohref="true">
              Optimization
              <svg width="10px" height="6px" viewBox="0 0 10 6">
                <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                  <path d="M0.292893219,0.292893219 C0.65337718,-0.0675907428 1.22060824,-0.0953202783 1.61289944,0.209704612 L1.70710678,0.292893219 L5,3.585 L8.29289322,0.292893219 C8.65337718,-0.0675907428 9.22060824,-0.0953202783 9.61289944,0.209704612 L9.70710678,0.292893219 C10.0675907,0.65337718 10.0953203,1.22060824 9.79029539,1.61289944 L9.70710678,1.70710678 L5.70710678,5.70710678 C5.34662282,6.06759074 4.77939176,6.09532028 4.38710056,5.79029539 L4.29289322,5.70710678 L0.292893219,1.70710678 C-0.0976310729,1.31658249 -0.0976310729,0.683417511 0.292893219,0.292893219 Z" className="svg-fill" fill="#7D7C83" fillRule="nonzero"></path>
                </g>
              </svg>
            </a>
          </h4>
          <div id="sidebar-optimization-collapsible" className="sidebar-collapsible sidebar-expanded">
            <ul>
              <li>
                <NavLink onClick={(event, { isActive }) => {isActive && event.preventDefault();closeSelectMenu}} to="/docs/add-google-analytics" className={({ isActive }) => isActive ?  "active" : "hidden"}>
                  Add Google Analytics
                </NavLink>
              </li>
              {/*<li>
                <NavLink onClick={(event, { isActive }) => {isActive && event.preventDefault();closeSelectMenu}} to="/docs/test" className={({ isActive }) => isActive ?  "active" : "hidden"}>
                  Test
                </NavLink>
              </li>*/}
            </ul>
          </div>
        </div>
      </Mobile>
    </>
  )
};

export default DocsMenu;
