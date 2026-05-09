import React, { useState, useEffect } from 'react';
import api from '../../store/api';

const ForgotPasswordForm = ({ onForgotPasswordSuccess, inputFull }) => {
  const [email, setEmail] = useState('');
  const [checkEmail, setCheckEmail] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (setField) => (event) => {
    setField(event.target.value);
    setError(false);
  }

  const handleResendClick = (event) => {
    event.preventDefault();
    setCheckEmail(false);
  }

  const resetPassword = (event) => {
    event.preventDefault();
    if (!email) {

    } else {
      setLoading(true);
      api.post('/auth/password/reset/', {
        email: email,
      }).then(() => {
        //onForgotPasswordSuccess();
        setTimeout(
          function() {
            setLoading(false);
            setCheckEmail(true);
          },
          800
        );
        //history.push(`/reset-password`);
      }).catch((error) => {
        //let message = '';
        let message = '';
        //console.log(error.response.data)
        if (error.response.data.email) {
          message = error.response.data.email;
        } else {
          message = 'An error occurred. Please try again.';
        }
        setError(message);
        setTimeout(
          function() {
            setLoading(false);
          },
          800
        );
      });
    }
  }

  useEffect(() => {
    const listener = event => {
      if (event.code === "Enter" || event.code === "NumpadEnter") {
        //console.log("Enter key was pressed. Run your function.");
        event.preventDefault();
        document.getElementById("submit").click();
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, []);

  return (
    <form onSubmit={resetPassword} noValidate>
      {checkEmail ?
        <>
          <div className="modal-header modal-header-page-form">
            <span className="modal-title modal-title-full">Reset link sent</span>
          </div>
          <div className="modal-footer">
            <p className="helper-text-full">
              Didn't receive the email? <a onClick={handleResendClick} nohref="true">Try again</a>
            </p>
          </div>
        </>
      :
        <>
          <div className="modal-header modal-header-page-form">
            <span className="modal-title modal-title-full">Reset your password</span>
          </div>
          <div className="modal-body" style={{'paddingTop':'16px'}}>

            <div className="input-container">
              <input
                className={inputFull ? "input-only input-full" : "input-top"}
                type="text"
                name="email"
                autoComplete="off"
                onChange={handleChange(setEmail)}
                value={email}
                maxLength="254"
                //autoFocus
                required
                form="novalidateform"
              />
              <div className="floating-label">Email</div>
            </div>

            {error &&
              <div className={inputFull ? "helper-text helper-text-full" : "helper-text"}>
                <div className="errors">
                  {error}
                </div>
              </div>
            }
          </div>
          <div className="modal-buttons">
            {loading ?
              <button className={inputFull ? "btn btn-medium btn-full btn-blue" : "btn btn-medium btn-blue"} type="submit">
                <div className="btn-loading">Loading...</div>
              </button>
            :
              <button id="submit" className={inputFull ? "btn btn-medium btn-full btn-blue" : "btn btn-medium btn-blue"} type="submit">
                Reset password
              </button>
            }
          </div>
        </>
      }


    </form>
  );
};

export default ForgotPasswordForm;
