import React from 'react'
import ReactModal from 'react-modal';
import { Link } from "react-router-dom";
import LoginForm from './LoginForm';

const modalStyles = {
  content : {
    border: '0',
    borderRadius: '19px',
    padding: '0 24px 10px',
    width: '80%',
    maxWidth: '304px',
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)'
  },
  overlay: {
    //backgroundColor: 'rgba(247,247,248,1)',
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: '10',
  },
};

ReactModal.setAppElement('#react')

export default class SignInModal extends React.Component {
  constructor (props) {
    super(props);
    this.state = {
    };
  }

  render() {
    return (
      <ReactModal
        isOpen={this.props.showSignInModal}
        style={modalStyles}
        onRequestClose={this.props.closeSignInModal}
        shouldCloseOnOverlayClick={true}
        contentLabel=""
      >
      <div className="modal-header modal-header-modal-form-lg">
        <span className="modal-title modal-title-full modal-title-centered">Log in</span>
      </div>
      <div className="modal-body">
        <LoginForm onLoginSuccess={this.props.onLoginSuccess} onLoginSuccessRedirect={true} inputFull={true} autoFocus={true} />
        <div className="modal-prefooter">
          <p className="helper-text helper-text-full">
            <Link to={`/forgot-password`} className="gray">Forgot password?</Link>
          </p>
        </div>
        <div className="modal-footer modal-footer-centered">
          <p className="helper-text helper-text-full">
            Don't have an account? <Link to={this.state.next ? `/join?next=${this.state.next}` : `/join`}>Sign up</Link>
          </p>
        </div>
      </div>
      </ReactModal>
    )
  }
}
