import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from "react-router-dom";
import HeaderLoggedOut from '../HeaderLoggedOut';
import ForgotPasswordForm from './ForgotPasswordForm';



export default class ForgotPasswordPage extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount() {

  }

  componentWillUnmount() {

  }

  render() {
    return (
      <>
        <div className="cover">
          <HeaderLoggedOut hideMenu={true} transparent={true} />
          <Helmet>
            <title>Forgot Password • Learn Django & React</title>
            <meta property="og:title" content="Forgot Password • Learn Django & React" />
            <meta property="og:url" content="https://learndjangoreact.com/forgot-password" />
          </Helmet>
          <div className="container">
            <div className="">
              <div className="cover-form">
                <ForgotPasswordForm onForgotPasswordSuccess={this.props.onForgotPasswordSuccess} inputFull={true} />
                <div className="modal-footer modal-footer-fixed-bottom">
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }
}
