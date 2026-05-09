import React from 'react';
import { Helmet } from 'react-helmet';
//import HeaderBack from '../HeaderBack';
import HeaderLoggedOut from '../HeaderLoggedOut';
import ConfirmEmailSubscribeForm from './ConfirmEmailSubscribeForm';



export default class ConfirmEmailSubscribePage extends React.Component {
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
            <title>Confirm Email • Learn Django & React</title>
            <meta property="og:title" content="Confirm Email • Learn Django & React" />
            <meta property="og:url" content="https://learndjangoreact.com/confirm" />
          </Helmet>
          <div className="container">
            <div className="">
              <div className="cover-form">
                <ConfirmEmailSubscribeForm inputFull={true} />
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
