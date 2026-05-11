import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../store/api';
import Toast from "../Utilities/Toast";

const SignUpForm = ({ onSignUpSuccess, inputFull, autoFocus, onSignUpSuccessRedirect }) => {
  //console.log(onSignUpSuccess)
  const [email, setEmail] = useState('');
  //const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const search = useLocation().search;
  const next = new URLSearchParams(search).get('next');
  const [showToast, setShowToast] = useState(false);
  const [toastText, setToastText] = useState('');

  const handleChange = (setField) => (event) => {
    setField(event.target.value);
    setError(false);
  }

  const signUp = (event) => {
    event.preventDefault();
    // Click 'Sign up' button on SignUpModal
    //window.fathom.trackGoal('X3BRVYPP', 0);
    //if (!email || !password || !username) {
    if (!email || !password) {
      if (!email && !password) {
        setError('Email and password are required.');
      } else if (!email && password) {
        setError('Email is required.');
      } else {
        if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
          setError('Invalid email address.');
        } else {
          setError('Password is required.');
        }
      }
    } else if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
      setError('Invalid email address.');
    } else {
      setLoading(true);
      api.post('/auth/r/', {
        email: email,
        password1: password,
        password2: password,
        //username: username.toLowerCase(),
      }).then(() => {
        // onSignUpSuccess() on SignUpModal
        //window.fathom.trackGoal('DINBAXBQ', 0);
        onSignUpSuccess();
        if (onSignUpSuccessRedirect) {

          if (next) {
            navigate(`/?next=${next}`);
          } else {
            navigate(`/`);
          }
          //window.location.href = '/complete-profile';
        }
      }).catch((error) => {
        let message = '';
        //console.log(error)
        if(error && error.response && error.response.data) {
          if (error.response.data.email) {
            if (error.response.data.email == "A user is already registered with this e-mail address.") {
              message = "That email is already registered."
            } else if (error.response.data.email == "Enter a valid email address.") {
              message = "Invalid email address."
            } else {
              message = error.response.data.email;
            }
          } else if (error.response.data.password1) {
            message = error.response.data.password1;
            if ((error.response.data.password1[0] == "This password is too short. It must contain at least 8 characters.") && (error.response.data.password1[1] == "This password is too common.")) {
              message = "This password is too short. It must contain at least 8 characters."
            }
            // if (error.response.data.password1[1] == "This password is too common.") {
            //   message += " This password is too common."
            // }
          // } else if (error.response.data.username) {
          //   if (error.response.data.username == "A user with that username already exists.") {
          //     message = "That username is already taken."
          //   } else if (error.response.data.username == "Ensure this field has at least 3 characters.") {
          //     message = "Username must be at least 3 characters."
          //   } else if (error.response.data.username == "Username can not be used. Please use other username.") {
          //     message = "That username is not available."
          //   } else {
          //     message = error.response.data.username;
          //   }
          } else {
            message = 'An error occurred. Please try again.';
          }
        }

        setTimeout(
          function() {
            setError(message);
            setLoading(false);
          },
          600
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
    <form onSubmit={signUp} autoComplete="off" noValidate>

      <div className="modal-body">
        <div className="input-container">
          <input
            className={inputFull ? "input-top input-full" : "input-top"}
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
            //onInvalid={(e) => e.target.setCustomValidity('Email cannot be blank')}
          />
          <div className="floating-label">Email</div>
        </div>

        {/*<div className="input-container">
          <input
            className={inputFull ? "input-middle input-full" : "input-middle"}
            type="text"
            name="username"
            autoComplete="off"
            autoCapitalize="off"
            onChange={handleChange(setUsername)}
            value={username.toLowerCase()}
            maxLength="30"
            onKeyPress={(event) => {
              let key = event.key;
              let keyCharCode = key.charCodeAt(0);
              // 0-9
              if(keyCharCode >= 48 && keyCharCode <= 57) {
                return key;
              }
              // A-Z
              if(keyCharCode >= 65 && keyCharCode <= 90) {
                return key;
              }
              // ._
              if(keyCharCode == 46 || keyCharCode == 95) {
                return key;
              }
              // a-z
              if(keyCharCode >= 97 && keyCharCode <= 122) {
                return key;
              }
              event.preventDefault();
              event.stopPropagation();
            }}
            required
          />
          <div className="floating-label">Username</div>
        </div>*/}

        <div className="input-container">
          <input
            className={inputFull ? "input-bottom input-full" : "input-bottom"}
            type="password"
            name="password"
            autoComplete="off"
            autoCapitalize="off"
            onChange={handleChange(setPassword)}
            value={password}
            required
            form="novalidateform"
            //onInvalid={(e) => e.target.setCustomValidity('Password cannot be blank')}
          />
          <div className="floating-label">Password</div>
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
            Sign up
          </button>
        }
      </div>
    </form>
  );
};

export default SignUpForm;
