import React, { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import { store } from '../../store';
import { Desktop, Tablet, Mobile, Default } from "../Utilities/Breakpoints";
import SyntaxHighlighter from 'react-syntax-highlighter';
import github from 'react-syntax-highlighter/dist/esm/styles/hljs/atom-one-light.js';
import HeaderLoggedIn from '../HeaderLoggedIn';
import HeaderLoggedOut from '../HeaderLoggedOut';
import DocsMenu from './DocsMenu';
import Footer from '../Footer';

const renderLoader = () => '';

const DocsAddGoogleAnalytics = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = store.getState().login.user.profile;

  return (
    <>
      <Helmet>
        <title>Add Google Analytics • Learn Django & React</title>
        <meta name="twitter:title" content="Add Google Analytics • Learn Django & React" />
        <link rel="canonical" href="https://learndjangoreact.com/docs/add-google-analytics" />
      </Helmet>
      {loggedIn ?
        <HeaderLoggedIn />
      :
        <HeaderLoggedOut />
      }
      <div className="page">
        <div className="container">
          <DocsMenu />
          <div className="content">
            <div className="article">
              <h1 className="title">Add Google Analytics</h1>
              <p className="subtitle">How to add Google Analytics 4 to your React app.</p>
              <hr />
              <section id="installation" className="anchor-h2">
                <h2>Installation</h2>
                <p>Install <a href="https://www.npmjs.com/package/react-ga4" target="_blank">React Google Analytics 4</a>:</p>
                <div className="highlight">
                  <SyntaxHighlighter language="shell" style={github} wrapLines={true}>
                    {`npm install react-ga4 --save-dev --legacy-peer-deps`}
                  </SyntaxHighlighter>
                </div>
                <p>In your app root, initialize it with your Google Analytics measurement ID:</p>
                <div className="highlight">
                  <SyntaxHighlighter language="javascript" style={github} wrapLines={true}>
                    {`import ReactGA from 'react-ga4';\n\n// ...\n\nReactGA.initialize('G-A12BC3DE4F');`}
                  </SyntaxHighlighter>
                </div>
              </section>
              <section id="implementation" className="anchor-h3">
                <h3>Implementation</h3>
                <p>In each view you want to track, add this line to <code className="code-text">componentDidMount</code> in class components or to <code className="code-text">useEffect</code> in function components:</p>
                <div className="highlight">
                  <SyntaxHighlighter language="javascript" style={github} wrapLines={true}>
                    {`ReactGA.pageview(window.location.pathname);`}
                  </SyntaxHighlighter>
                </div>
                {/*<p><a href="https://medium.com/geekculture/how-to-use-google-analytics-on-reactjs-in-5-minutes-7f6b43017ba9" target="_blank">How to Use Google Analytics on ReactJS in 5 Minutes</a></p>*/}
              </section>
              <section id="advanced-implementation" className="anchor-h3">
                <h3>Advanced Implementation</h3>
                <p>In the file where you route your components, add a function like this to automatically send the pathname on location change:</p>
                <div className="highlight">
                  <SyntaxHighlighter language="javascript" style={github} wrapLines={true}>
                    {`import { useEffect, useState } from \"react\";\r\nimport { useLocation } from \"react-router-dom\";\r\nimport ReactGA4 from \"react-ga4\";\r\n\r\nconst ReactGA = () => {\r\n  const location = useLocation();\r\n  const [initialized, setInitialized] = useState(false);\r\n\r\n  useEffect(() => {\r\n    if (!window.location.href.includes(\"localhost\")) {\r\n      ReactGA4.initialize(\"G-A12BC3DE4F\");\r\n    }\r\n    setInitialized(true);\r\n  }, []);\r\n\r\n  useEffect(() => {\r\n    if (initialized) {\r\n      ReactGA4.pageview(location.pathname + location.search);\r\n    }\r\n  }, [initialized, location]);\r\n\r\n  return null;\r\n}\r\n\r\nexport default ReactGA;`}
                  </SyntaxHighlighter>
                </div>
                {/*<p><a href="https://medium.com/geekculture/how-to-use-google-analytics-on-reactjs-in-5-minutes-7f6b43017ba9" target="_blank">How to Use Google Analytics on ReactJS in 5 Minutes</a></p>*/}
              </section>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
};

export default DocsAddGoogleAnalytics;
