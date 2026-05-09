import React from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './store';
import CacheBuster from './components/Utilities/CacheBuster';
import ScrollTop from "./components/Utilities/ScrollTop";
import ReactGA from "./components/Utilities/ReactGA";
import Auth from './components/Auth';
import LogoutPage from './components/Auth/LogoutPage';
import Home from './components/Home';
import Features from './components/Tutorial/Tutorial';
import Docs from './components/Docs/Docs';
import DocsGettingStarted from './components/Docs/DocsGettingStarted';
import DocsDeployToHeroku from './components/Docs/DocsDeployToHeroku';
import DocsConfigureStripe from './components/Docs/DocsConfigureStripe';
import DocsCustomization from './components/Docs/DocsCustomization';
import Account from './components/Account';
import CompleteProfile from './components/CompleteProfile';
import ConfirmEmailSubscribePage from './components/Auth/ConfirmEmailSubscribePage';
import Privacy from './components/Legal/Privacy';
import Cookies from './components/Legal/Cookies';
import Terms from './components/Legal/Terms';
import RefundPolicy from './components/Legal/RefundPolicy';
import Pricing from './components/Pricing';

import '../scss/app.scss';

const App = () => {
  return (
    <CacheBuster>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <BrowserRouter>
            <ReactGA />
            <ScrollTop />
            <Routes>
              <Route path="login" element={<Auth loginPage={true}><Home /></Auth>} />
              <Route path="join" element={<Auth signupPage={true}><Home /></Auth>} />
              <Route path="success" element={<Auth stripeSuccessPage={true}><Home /></Auth>} />
              <Route path="cancel" element={<Auth stripeCancelPage={true}><Home /></Auth>} />
              <Route path="account" element={<Auth accountPage={true}><Account /></Auth>} />
              <Route path="features" element={<Features />} />
              <Route path="tutorial" element={<Features />} />
              <Route path="tutorial/:slug" element={<Features />} />
              <Route path="docs/getting-started" element={<DocsGettingStarted />} />
              <Route path="docs/deploy-to-heroku" element={<DocsDeployToHeroku />} />
              <Route path="docs/configure-stripe" element={<DocsConfigureStripe />} />
              <Route path="docs/customization" element={<DocsCustomization />} />
              <Route path="docs/:slug" element={<Docs />} />
              <Route path="docs" element={<Docs />} />
              <Route path="accounts/github/login/callback/" element={<Auth authProvider={'github'} />} />
              <Route path="complete-profile" element={<Auth completeProfilePage={true}><CompleteProfile /></Auth>} />
              <Route path="confirm" element={<ConfirmEmailSubscribePage />} />
              <Route path="forgot-password" element={<Auth forgotPasswordPage={true}><Home /></Auth>} />
              <Route path="password-reset/confirm/:uid/:token/" element={<Auth resetPasswordPage={true}><Home /></Auth>} />
              <Route path="privacy" element={<Privacy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="cookies" element={<Cookies />} />
              <Route path="refund-policy" element={<RefundPolicy />} />
              <Route path="pricing" element={<Pricing />} />
              <Route path="logout" element={<Auth logoutPage={true}><LogoutPage /></Auth>} />
              <Route path="*" element={<Auth homePage={true}><Home /></Auth>} />
            </Routes>
          </BrowserRouter>
        </PersistGate>
      </Provider>
    </CacheBuster>
  );
};

export default App;
