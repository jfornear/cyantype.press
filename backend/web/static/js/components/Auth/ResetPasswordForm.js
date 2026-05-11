import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../store/api';


const ResetPasswordForm = ({ onResetPasswordSuccess, inputFull }) => {
  const { uid, token } = useParams();
  //console.log('uid: ' + uid);
  //console.log('token: ' + token);
  const [resetPasswordSuccess, setResetPasswordSuccess] = useState(false);
  const [newPassword1, setNewPassword1] = useState('');
  const [newPassword2, setNewPassword2] = useState('');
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

  const resetPassword = (event) => {
    event.preventDefault();
    if (!newPassword1 || !newPassword2) {
      let message = 'The passwords you entered don\'t match.';
      setError(message);
      setTimeout(
        function() {
          setLoading(false);
        },
        800
      );
    } else if (newPassword1 != newPassword2) {
      let message = 'The passwords you entered don\'t match.';
      setError(message);
      setTimeout(
        function() {
          setLoading(false);
        },
        800
      );
    } else {
      setLoading(true);
      api.post('/auth/password/reset/confirm/', {
        uid: uid,
        token: token,
        new_password1: newPassword1,
        new_password2: newPassword2,
      }).then(() => {
        //onResetPasswordSuccess();
        setResetPasswordSuccess(true);
        setTimeout(
          function() {
            //setLoading(false);
            navigate(`/login`);
          },
          3200
        );
      }).catch((error) => {
        let message = '';
        // //let message = 'An error occurred while logging in. Please try again.';
        //console.log(error)
        if (error.response.data.new_password2) {
          message = error.response.data.new_password2[0]
        } else if (error.response.data.token) {
          message = 'Reset link expired.';
        } else {
          message = 'Invalid password. Please try again.';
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
      {!resetPasswordSuccess ?
        <>
          <div className="modal-header modal-header-page-form">
            <span className="modal-title modal-title-full">Choose a new password</span>
          </div>
          <div className="modal-body" style={{'paddingTop':'16px'}}>

            <div className="input-container">
              <input
                className={inputFull ? "input-top input-full" : "input-middle"}
                type="password"
                name="new_password1"
                autoComplete="off"
                onChange={handleChange(setNewPassword1)}
                value={newPassword1}
                required
                form="novalidateform"
              />
              <div className="floating-label">New password</div>
            </div>

            <div className="input-container">
              <input
                className={inputFull ? "input-bottom input-full" : "input-middle"}
                type="password"
                name="new_password2"
                autoComplete="off"
                onChange={handleChange(setNewPassword2)}
                value={newPassword2}
                required
                form="novalidateform"
              />
              <div className="floating-label">Confirm password</div>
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
                Save
              </button>
            }
          </div>
        </>
      :
        <>
          <div className="modal-header modal-header-page-form">
            <span className="modal-title modal-title-full">Password updated!</span>
          </div>
          <div className="modal-footer">
            <p className="helper-text-full">
              <a onClick={handleLogInClick} href="#">Log in</a>
            </p>
          </div>
        </>
      }

    </form>
  );
};

export default ResetPasswordForm;
