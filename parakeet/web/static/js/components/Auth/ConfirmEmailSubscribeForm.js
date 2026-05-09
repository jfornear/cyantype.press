import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../store/api';


const ConfirmEmailSubscribeForm = ({ inputFull }) => {
  const [confirmEmailSuccess, setConfirmEmailSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [confirmationCode, setConfirmationCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (setField) => (event) => {
    setField(event.target.value);
    setError(false);
  }

  const handleLogInClick = (event) => {
    event.preventDefault();
    navigate(`/login`);
  }

  const confirmEmail = (event) => {
    event.preventDefault();
    if (!email || !confirmationCode) {
      //let message = 'The confirmation code expired.';
      // setError(message);
      setTimeout(
        function() {
          setLoading(false);
        },
        800
      );
    } else {
      setLoading(true);
      api.post('/api/confirm-email-subscribe/', {
        email: email,
        confirmation_code: confirmationCode,
      }).then(() => {
        //onResetPasswordSuccess();
        setConfirmEmailSuccess(true);
        setTimeout(
          function() {
            //setLoading(false);
            navigate(`/login`);
          },
          3200
        );
      }).catch((error) => {
        // let message = '';
        let message = 'An error occurred. Please try again.';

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
    <form onSubmit={confirmEmail} noValidate>
      {!confirmEmailSuccess ?
        <>
          <div className="modal-header modal-header-page-form">
            <span className="modal-title modal-title-full">Confirm your email</span>
          </div>
          <div className="modal-body" style={{'paddingTop':'16px'}}>
            <div className="input-container">
              <input
                className={inputFull ? "input-top input-full" : "input-middle"}
                type="text"
                name="email"
                autoComplete="off"
                autoCapitalize="off"
                onChange={handleChange(setEmail)}
                value={email}
                maxLength="254"
                //autoFocus
                required
                form="novalidateform"
              />
              <div className="floating-label">Email</div>
            </div>

            <div className="input-container">
              <input
                className={inputFull ? "input-bottom input-full" : "input-middle"}
                type="password"
                name="confirmation_code"
                autoComplete="off"
                onChange={handleChange(setConfirmationCode)}
                value={confirmationCode}
                required
                form="novalidateform"
              />
              <div className="floating-label">Confirmation code</div>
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
                Confirm
              </button>
            }
          </div>
        </>
      :
        <>
          <div className="modal-header modal-header-page-form">
            <span className="modal-title modal-title-full">Thank you!</span>
          </div>
          <div className="modal-footer">
            <p className="helper-text-full">
              <a onClick={handleLogInClick} href="#">Continue</a>
            </p>
          </div>
        </>
      }

    </form>
  );
};

export default ConfirmEmailSubscribeForm;
