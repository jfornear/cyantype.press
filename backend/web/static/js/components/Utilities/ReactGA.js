import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import ReactGA4 from "react-ga4";

const ReactGA = () => {
  const location = useLocation();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!window.location.href.includes("localhost")) {
      ReactGA4.initialize("G-B61CP6GZ6G");
    }
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (initialized) {
      ReactGA4.pageview(location.pathname + location.search);
    }
  }, [initialized, location]);

  return null;
}

export default ReactGA;
