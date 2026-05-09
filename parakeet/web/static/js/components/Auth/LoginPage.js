import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import HeaderLoggedOut from '../HeaderLoggedOut';
import LoginForm from './LoginForm';
import SocialAuth from './SocialAuth';



export default class LoginPage extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
      next: new URLSearchParams(window.location.search).get("next"),
    };
  }

  componentDidMount() {

  }

  componentWillUnmount() {

  }

  render() {
    return (
      <>
        <Helmet>
          <title>Login • Learn Django & React</title>
          <meta property="og:title" content="Login • Learn Django & React" />
          <meta property="og:url" content="https://learndjangoreact.com/login" />
        </Helmet>
        <HeaderLoggedOut hideMenu={true} transparent={true} />
        <div className="cover">
          <div className="container">
            <div className="">
              <div className="cover-form">
                <div className="modal-header modal-header-page-form">
                  <span className="modal-title modal-title-full">Sign in to your account</span>
                </div>
                <SocialAuth socialAuthButtonText={"Sign in"} />
                <LoginForm onLoginSuccess={this.props.onLoginSuccess} inputFull={true} />
                <div className="modal-prefooter">
                  <p className="helper-text helper-text-small helper-text-full">
                    Need an account? <Link className="blue" to={this.state.next ? `/join?next=${this.state.next}` : `/join`}>Sign up</Link>
                  </p>
                </div>
                <div className="modal-footer modal-footer-fixed-bottom">
                  <p className="helper-text helper-text-full">
                    Forgot your password? <Link to={`/forgot-password`} className="gray">Reset it</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}
