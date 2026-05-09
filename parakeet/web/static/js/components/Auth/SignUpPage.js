import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import HeaderLoggedOut from '../HeaderLoggedOut';
import SignUpForm from './SignUpForm';
import SocialAuth from './SocialAuth';



export default class SignupPage extends React.Component {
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
          <title>Sign Up • Learn Django & React</title>
          <meta property="og:title" content="Sign Up • Learn Django & React" />
          <meta property="og:url" content="https://learndjangoreact.com/join" />
        </Helmet>
        <HeaderLoggedOut hideMenu={true} transparent={true} />
        <div className="cover">
          <div className="container">
            <div className="">
              <div className="cover-form">
                <div className="modal-header modal-header-page-form">
                  <span className="modal-title modal-title-full">Sign up to get started</span>
                </div>
                <SocialAuth socialAuthButtonText={"Sign up"} />
                <SignUpForm onSignUpSuccess={this.props.onSignUpSuccess} inputFull={true} autoFocus={true} />
                <div className="modal-prefooter">
                  <p className="helper-text helper-text-small helper-text-full">
                    By signing up you agree to our <Link to="/terms" className="gray">terms of service</Link>.
                  </p>
                </div>
                <div className="modal-footer modal-footer-fixed-bottom">
                  {/*
                  <p className="helper-text helper-text-full" style={{fontSize:'11px', lineHeight: '16px'}}>
                    Signing up for ReadyKit is fast and free — no spam or annoying notifications. By continuing, you agree to the <Link to={`/terms`}>Terms of Use</Link> and <Link to={`/privacy`}>Privacy Policy</Link>.
                  </p>
                  */}
                  <p className="helper-text helper-text-full">
                    Already have an account? <Link className="blue" to={this.state.next ? `/login?next=${this.state.next}` : `/login`}>Sign in</Link>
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
