import React from 'react';
import { Helmet } from 'react-helmet';
//import HeaderBack from '../HeaderBack';
import HeaderLoggedOut from '../HeaderLoggedOut';
import ResetPasswordForm from './ResetPasswordForm';



export default class ResetPasswordPage extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
    };
  }

  componentDidMount() {

  }

  render() {
    return (
      <>
        <div className="cover">
          <HeaderLoggedOut hideMenu={true} transparent={true} />
          <Helmet>
            <title>Reset Password • Learn Django & React</title>
            <meta property="og:title" content="Reset Password • Learn Django & React" />
            <meta property="og:url" content="https://learndjangoreact.com/reset-password" />
          </Helmet>
          <div className="container">
            <div className="">
              <div className="cover-form">
                <ResetPasswordForm onResetPasswordSuccess={this.props.onResetPasswordSuccess} inputFull={true} />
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
