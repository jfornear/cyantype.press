import React, { useState } from 'react'
import ReactModal from 'react-modal';
import { Link, Navigate } from 'react-router-dom';
import api from '../store/api';
import { store } from '../store';
import Tabs from './Utilities/Tabs';

const githubOAuthUrl = () => {
  if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
    return 'https://github.com/login/oauth/authorize?client_id=39dc60f2481754082505&scope=user:email';
  }
  return 'https://github.com/login/oauth/authorize?client_id=8c5f938e8fec9ff9a09f&scope=user:email';
};

const modalStyles = {
  content : {
    border: '0',
    borderRadius: '19px',
    padding: '0 20px 10px',
    width: '80%',
    maxWidth: '320px',
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)'
  },
  overlay: {
    //backgroundColor: 'rgba(247,247,248,1)',
    backgroundColor: 'rgba(0,0,0,0.4)',
    zIndex: '10',
  },
};

ReactModal.setAppElement('#react')

export default class UpgradeModal extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
      session: [],
      loading: false,
      redirect: false,
      agreedToTerms: false,
    };
    this.handleAgreeToggle = this.handleAgreeToggle.bind(this);

    // this.handleUpgradeMonthlyClick = this.handleUpgradeMonthlyClick.bind(this);
    this.handleUpgradeAnnualClick = this.handleUpgradeAnnualClick.bind(this);
    this.handleRedirectClick = this.handleRedirectClick.bind(this);
    // this.handleUpgradeLifetimeClick = this.handleUpgradeLifetimeClick.bind(this);
  }

  // handleUpgradeMonthlyClick() {
  //   event.preventDefault();
  //   // Click 'Upgrade for $4/mo' in UpgradeModal
  //   // window.fathom.trackGoal('NQBGJYSV', 0);
  //   try {
  //     if (process.env.STRIPE_LIVE_MODE == 'True') {
  //       var priceId = 'price_1LCsZCB4XDVrmjF4heMPqqlU'
  //     } else {
  //       var priceId = 'price_1LCr8uB4XDVrmjF4B7OILkYH'
  //     }
  //     api.post('/api/create-checkout-session/', {priceId: priceId})
  //     .then((response) => {
  //       // console.log(response);
  //       // publishable key
  //       if (process.env.STRIPE_LIVE_MODE == 'True') {
  //         var stripe = Stripe('pk_live_51L8BmIB4XDVrmjF4ZnsbUKvNNozYYLiIZibNJ7Rlf5A0JR6UWJjFz1cpN05ICUkKkD913pdvNONnMtcIJek5kxFY00nHC6fRLT');
  //       } else {
  //         var stripe = Stripe('pk_test_51L8BmIB4XDVrmjF4xAlL0DiWRdcXbRDoxRzEGqKnf7E4EgRtiG0FyQiXyrALP7N5f3J9yQbKKkwDxHIqd72aN9uD005OO5Ke06');
  //       }
  //
  //       stripe
  //         .redirectToCheckout({
  //           sessionId: response.data.sessionId
  //         })
  //         .then(handleResult);
  //     }, (error) => {
  //       // console.log(error);
  //     });
  //   } catch {
  //
  //   }
  // }

  handleUpgradeAnnualClick(event) {
    event.preventDefault();
    this.setState({
      loading: true,
    })
    // Click 'Upgrade for $38/yr' in UpgradeModal
    // window.fathom.trackGoal('ZBCEXYSG', 0);
    try {
      if (process.env.STRIPE_LIVE_MODE == 'True') {
        var priceId = 'price_1Lap53B4XDVrmjF4exSJgCLV'
      } else {
        var priceId = 'price_1LapBwB4XDVrmjF467qGk1z3'
      }
      api.post('/api/create-checkout-session/', {priceId: priceId})
      .then((response) => {
        // console.log(response);
        // publishable key
        // console.log(process.env.STRIPE_LIVE_MODE);
        if (process.env.STRIPE_LIVE_MODE == 'True') {
          var stripe = Stripe('pk_live_51L8BmIB4XDVrmjF4ZnsbUKvNNozYYLiIZibNJ7Rlf5A0JR6UWJjFz1cpN05ICUkKkD913pdvNONnMtcIJek5kxFY00nHC6fRLT');
        } else {
          var stripe = Stripe('pk_test_51L8BmIB4XDVrmjF4xAlL0DiWRdcXbRDoxRzEGqKnf7E4EgRtiG0FyQiXyrALP7N5f3J9yQbKKkwDxHIqd72aN9uD005OO5Ke06');
        }

        stripe
          .redirectToCheckout({
            sessionId: response.data.sessionId
          })
          .then(handleResult);
      }, (error) => {
        // console.log(error);
        this.setState({
          loading: false,
        })
      });
    } catch {
      this.setState({
        loading: false,
      })
    }
  }

  handleRedirectClick(event) {
    event.preventDefault();
    document.body.classList.remove('hamburger-menu-open');
    this.setState({ redirect: true });
  }

  handleAgreeToggle(event) {
    this.setState({ agreedToTerms: event.target.checked });
  }

  // handleUpgradeLifetimeClick() {
  //   event.preventDefault();
  //   window.fathom.trackGoal('NQBGJYSV', 0);
  //   try {
  //     if (process.env.STRIPE_LIVE_MODE == 'True') {
  //       var priceId = 'price_1KLasyEqZr3dS0PFuKynPI5Y'
  //     } else {
  //       var priceId = 'price_1JBG2YEqZr3dS0PFfVlR91bF'
  //     }
  //     api.post('/api/create-checkout-session/', {priceId: priceId})
  //     .then((response) => {
  //       // console.log(response);
  //       // publishable key
  //       if (process.env.STRIPE_LIVE_MODE == 'True') {
  //         var stripe = Stripe('pk_live_hFIO6EjREDHde6opIi3HEoOr00lUUkZMRe');
  //       } else {
  //         var stripe = Stripe('pk_test_4ZIAGB3z61IHxIptJzfFgOaK');
  //       }
  //
  //       stripe
  //         .redirectToCheckout({
  //           sessionId: response.data.sessionId
  //         })
  //         .then(handleResult);
  //     }, (error) => {
  //       // console.log(error);
  //     });
  //   } catch {
  //
  //   }
  //}



  render() {
    return (
      <ReactModal
        isOpen={this.props.showUpgradeModal}
        style={modalStyles}
        onRequestClose={this.props.closeUpgradeModal}
        shouldCloseOnOverlayClick={true}
        contentLabel=""
      >
        {this.state.redirect && (
          <Navigate to="/join" />
        )}
        <div className="modal-header modal-header-small">
          <span className="modal-title modal-title-full">Developer</span>
        </div>
        <div className="modal-body">
          <div className="modal-upgrade">
            <ul  style={{'marginBottom':'26px'}}>

              <li className="modal-upgrade-item">
                <svg width="23" height="23" viewBox="0 0 23 23">
                  <g fill="none" fillRule="evenodd">
                    <path className="svg-fill" fill="#1A1A1A" d="M17.0509,6.2808 L9.7469,13.7548 L7.7659,11.5128 C6.8989,10.7648 5.5369,11.6368 6.1559,12.7588 L8.5089,16.7448 C8.8799,17.2428 9.7469,17.7408 10.6129,16.7448 C10.9849,16.2458 18.0409,7.4018 18.0409,7.4018 C18.9079,6.4058 17.7939,5.5338 17.0509,6.2808"/>
                  </g>
                </svg>
                Access private GitHub repo
              </li>

              <li className="modal-upgrade-item">
                <svg width="23" height="23" viewBox="0 0 23 23">
                  <g fill="none" fillRule="evenodd">
                    <path className="svg-fill" fill="#1A1A1A" d="M17.0509,6.2808 L9.7469,13.7548 L7.7659,11.5128 C6.8989,10.7648 5.5369,11.6368 6.1559,12.7588 L8.5089,16.7448 C8.8799,17.2428 9.7469,17.7408 10.6129,16.7448 C10.9849,16.2458 18.0409,7.4018 18.0409,7.4018 C18.9079,6.4058 17.7939,5.5338 17.0509,6.2808"/>
                  </g>
                </svg>
                Advanced tutorials and code
              </li>

              <li className="modal-upgrade-item">
                <svg width="23" height="23" viewBox="0 0 23 23">
                  <g fill="none" fillRule="evenodd">
                    <path className="svg-fill" fill="#1A1A1A" d="M17.0509,6.2808 L9.7469,13.7548 L7.7659,11.5128 C6.8989,10.7648 5.5369,11.6368 6.1559,12.7588 L8.5089,16.7448 C8.8799,17.2428 9.7469,17.7408 10.6129,16.7448 C10.9849,16.2458 18.0409,7.4018 18.0409,7.4018 C18.9079,6.4058 17.7939,5.5338 17.0509,6.2808"/>
                  </g>
                </svg>
                Priority support on Discord
              </li>

            </ul>

            {(() => {
              const state = store.getState();
              const loggedIn = state.login && state.login.loggedIn;
              const profile = loggedIn && state.login.user ? state.login.user.profile : null;
              const hasGithub = profile && profile.github_username;
              const buttonLabel = this.props.buttonText || 'Upgrade';
              const needsRedirect = !!this.props.redirectUrl;
              const needsGithub = loggedIn && !hasGithub && !needsRedirect;
              const checkoutDisabled = !this.state.agreedToTerms || this.state.loading;
              return (
                <div label="Billed Annually">
                  <div style={{'textAlign':'center','padding':'18px 0 16px', 'lineHeight':'1', 'fontWeight':'500', 'fontSize':'3rem'}}>
                    <span style={{'fontSize':'2rem'}}>$</span>
                    <span>99</span>
                    <span style={{'fontSize':'0.9375rem'}}>/ year</span>
                  </div>
                  <div style={{'textAlign':'center','fontSize':'0.8125rem','color':'#666','marginBottom':'24px'}}>
                    Annual subscription · non-refundable
                  </div>

                  <label style={{'display':'flex','alignItems':'flex-start','gap':'8px','fontSize':'0.8125rem','color':'#444','marginBottom':'16px','cursor':'pointer'}}>
                    <input
                      type="checkbox"
                      checked={this.state.agreedToTerms}
                      onChange={this.handleAgreeToggle}
                      style={{'marginTop':'3px'}}
                    />
                    <span>
                      I agree this is a non-refundable annual subscription and I&rsquo;ve read the{' '}
                      <Link to="/refund-policy" target="_blank" rel="noopener">refund policy</Link>{' '}
                      and{' '}
                      <Link to="/terms" target="_blank" rel="noopener">terms</Link>.
                    </span>
                  </label>

                  {needsRedirect ? (
                    <button onClick={this.handleRedirectClick} disabled={checkoutDisabled} className="btn btn-medium btn-full btn-blue">
                      {this.state.loading ? <div className="btn-loading">Loading...</div> : buttonLabel}
                    </button>
                  ) : needsGithub ? (
                    <a
                      href={githubOAuthUrl()}
                      className="btn btn-medium btn-full btn-blue"
                      style={checkoutDisabled ? {'pointerEvents':'none','opacity':'0.5'} : {}}
                      aria-disabled={checkoutDisabled}
                    >
                      Connect GitHub to continue
                    </a>
                  ) : (
                    <button onClick={this.handleUpgradeAnnualClick} disabled={checkoutDisabled} className="btn btn-medium btn-full btn-blue">
                      {this.state.loading ? <div className="btn-loading">Loading...</div> : buttonLabel}
                    </button>
                  )}

                  {needsGithub && (
                    <div className="modal-upgrade-help-text" style={{'fontSize':'0.75rem','marginTop':'8px'}}>
                      We invite your GitHub account to the private repo right after payment.
                    </div>
                  )}

                  {!this.props.showCancelButton ?
                    <div className="modal-upgrade-help-text">
                      <a href="#" onClick={this.props.closeUpgradeModal}>Not now</a>
                    </div>
                  :
                    <div className="modal-upgrade-help-text">
                      <a href="#" onClick={this.props.closeUpgradeModal}>Maybe later</a>
                    </div>
                  }
                </div>
              );
            })()}

            {/*<Tabs>
              <div label="Billed Monthly">
                <div style={{'textAlign':'center','padding':'18px 0 48px', 'lineHeight':'1', 'fontWeight':'500', 'fontSize':'3rem'}}>
                <span style={{'fontSize':'2rem'}}>$</span>
                  <span>49</span>
                  <span style={{'fontSize':'0.9375rem'}}>/ month</span>
                </div>
                <button onClick={this.handleUpgradeMonthlyClick} className="btn btn-medium btn-full btn-blue">
                  Upgrade
                </button>
                {!this.props.showCancelButton ?
                  <>
                    <div className="modal-upgrade-help-text">
                      Save 20% with annual billing!
                    </div>
                    <div className="modal-upgrade-help-text">
                      <a href="#" onClick={this.props.closeUpgradeModal}>
                        Not now
                      </a>
                    </div>
                  </>
                :
                  <div className="modal-upgrade-help-text">
                    <a href="#" onClick={this.props.closeUpgradeModal}>
                      Maybe later
                    </a>
                  </div>
                }
              </div>
              <div label="Billed Annually">
                <div style={{'textAlign':'center','padding':'18px 0 48px', 'lineHeight':'1', 'fontWeight':'500', 'fontSize':'3rem'}}>
                <span style={{'fontSize':'2rem'}}>$</span>
                  <span>39</span>
                  <span style={{'fontSize':'0.9375rem'}}>/ month</span>
                </div>
                <button onClick={this.handleUpgradeAnnualClick} className="btn btn-medium btn-full btn-blue">
                  Upgrade
                </button>
                {!this.props.showCancelButton ?
                  <>
                    <div className="modal-upgrade-help-text">
                      Save 20% with annual billing!
                    </div>
                    <div className="modal-upgrade-help-text">
                      <a href="#" onClick={this.props.closeUpgradeModal}>
                        Not now
                      </a>
                    </div>
                  </>
                :
                  <div className="modal-upgrade-help-text">
                    <a href="#" onClick={this.props.closeUpgradeModal}>
                      Maybe later
                    </a>
                  </div>
                }
              </div>
            </Tabs>*/}

          </div>
        </div>
      </ReactModal>
    )
  }
}
