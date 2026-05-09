import React from 'react'
import ReactModal from 'react-modal';
import { store } from '../store';
import Moment from 'react-moment';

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

export default class AccountModal extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
      loggedInUserProfile: store.getState().login.user.profile,
      loggedInUsername: store.getState().login.user.username,
      session: [],
      subscription: [],
    };

    this.handleCancelClick = this.handleCancelClick.bind(this);
  }

  componentDidMount() {
    // console.log(this.state.loggedInUserProfile.stripe_session_id)
    if (this.state.loggedInUserProfile.stripe_session_id) {
      fetch("/api/checkout-subscription/" + this.state.loggedInUserProfile.stripe_session_id)
        .then((result) => {
          return result.json()
          //this.setState({ sessionDetails: result });
        })
        .then((subscription) => {
          //logIn
          //this.props.onStripeSuccess();
          //console.log(subscription)
          this.setState({
            subscription: subscription,
          })
        })
        .catch((err) => {
          //console.log('Error when fetching Checkout session', err);

        });
    }
  }

  handleCancelClick(event) {
    event.preventDefault();
    try {
      if (this.state.loggedInUserProfile.stripe_session_id) {
        fetch("/api/stripe-customer-portal/" + this.state.loggedInUserProfile.stripe_session_id)
          .then((result) => {
            return result.json()
          })
          .then((data) => {
            // redirect to Stripe
            window.location.href = data.url;
            // this.setState({
            //   url: data.url,
            // })
          })
          .catch((err) => {

          });
      }
    } catch {

    }
  }

  render() {
    return (
      <ReactModal
        isOpen={this.props.showAccountModal}
        style={modalStyles}
        onRequestClose={this.props.closeAccountModal}
        shouldCloseOnOverlayClick={true}
        contentLabel=""
      >
        <div className="modal-header modal-header-small">
          <span className="modal-title modal-title-full">Learn Django & React</span>
        </div>
        <div className="modal-body">
          <div className="modal-upgrade">
            {this.state.subscription && !this.state.subscription.cancel_at_period_end ?
              <>
                <ul>
                  <li style={{textAlign:'center'}}>
                    Thanks for using Learn Django & React!
                    <br />
                    Your plan renews on <Moment unix format="LL" style={{whiteSpace:'nowrap'}}>{this.state.subscription.current_period_end}</Moment>.
                  </li>
                </ul>
              </>
            :
              <>
                <ul>
                  <li className="modal-upgrade-item" style={{textAlign:'center'}}>
                    <span className="badge-status badge-canceled">Canceled</span>
                  </li>
                  <li style={{textAlign:'center'}}>
                    Thanks for using Learn Django & React!
                    <br />
                    Your plan will be canceled on <Moment unix format="LL" style={{whiteSpace:'nowrap'}}>{this.state.subscription.cancel_at}</Moment>.
                  </li>
                </ul>
              </>
            }
            <div className="modal-upgrade-help-text">
              <a role="button" nohref="true" onClick={this.handleCancelClick}>
                Edit billing and payment
              </a>
            </div>
          </div>
        </div>
      </ReactModal>
    )
  }
}
