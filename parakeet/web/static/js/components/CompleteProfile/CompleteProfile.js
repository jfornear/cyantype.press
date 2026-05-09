import React from 'react';
import { Helmet } from 'react-helmet';
import { store } from '../../store';
// import HeaderNext from '../HeaderNext';
import CompleteProfileForm from './CompleteProfileForm';



const CompleteProfile = ({
  completeProfile,
}) => {

  const user = store.getState().login.user;
  const username = store.getState().login.user.username;

  return (
    <div className="cover">
      {/*<HeaderNext hideBack={true} showLogo={true} nextPath={`/`} />*/}
      <Helmet>
        <title>Complete Profile • Learn Django & React</title>
        <meta property="og:title" content="Complete Profile • Pinjour" />
        <meta property="og:url" content="https://learndjangoreact.com/complete-profile" />
      </Helmet>
      <div className="container">
        <div className="">
          <div className="cover-form">
            <div className="modal-header modal-header-page-form">
              <span className="modal-title modal-title-full">Add a profile photo</span>
            </div>
            <br />
            <CompleteProfileForm onCompleteProfile={completeProfile} />
            <div className="modal-footer">
              <p className="helper-text">
                {/*<a href="/">
                  Skip
                </a>*/}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompleteProfile;
