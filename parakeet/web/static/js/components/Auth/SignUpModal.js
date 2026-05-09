import React from 'react'
import ReactModal from 'react-modal';
import { Link } from "react-router-dom";
import SignUpForm from './SignUpForm';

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

export default class SignUpModal extends React.Component {
  constructor (props) {
    super(props);
    this.state = {

    };
    //console.log(this.props.onSignUpSuccess)
  }

  render() {
    return (
      <ReactModal
        isOpen={this.props.showSignUpModal}
        style={modalStyles}
        onRequestClose={this.props.closeSignUpModal}
        shouldCloseOnOverlayClick={true}
        contentLabel=""
      >
        <div className="modal-header modal-header-modal-form-lg">
          <span className="modal-title modal-title-full modal-title-centered">Sign up to get started!</span>
        </div>
        <div className="modal-body">
          {/*<p>
            {/*Create a photo map of your favorite places with hi-res landscape photos.*/}
            {/*Photo journal, for explorers.*/}
            {/*Photo maps for explorers*/}
          {/*</p>*/}
        </div>
        <SignUpForm onSignUpSuccess={this.props.onSignUpSuccess} onSignUpSuccessRedirect={true} inputFull={true} autoFocus={true} />
        <div className="modal-footer modal-footer-centered">
          {/*<p className="helper-text helper-text-small helper-text-full">
            By continuing, you agree to Pinjour's <Link to="/terms" className="gray">Terms of Use</Link> and confirm that you've read Pinjour's <Link to="/privacy" className="gray">Privacy Policy</Link>.
          </p>*/}
          <p className="helper-text helper-text-small helper-text-full">
            By continuing, you agree to Learn Django & React's <Link to="/terms" className="gray">Terms of Use</Link> and <Link to="/privacy" className="gray">Privacy Policy</Link>.
          </p>
          <p className="helper-text helper-text-full">
            Already have an account? <Link to={`/login`}>Log in</Link>
          </p>
        </div>
      </ReactModal>
    )
  }
}
