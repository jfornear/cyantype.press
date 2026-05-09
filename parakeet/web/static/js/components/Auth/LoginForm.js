import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../store/api';
import Toast from "../Utilities/Toast";

const LoginForm = ({ onLoginSuccess, inputFull, onLoginSuccessRedirect }) => {
  //const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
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

  const logIn = (event) => {
    event.preventDefault();
    setError(null);
    if (!email || !password) {
      if (!email && !password) {
        setError('Please enter your email and password.');
      } else if (!email && password) {
        // setError('Email is required.');
        setLoading(true);
        setTimeout(
          function() {
            setError('Sorry, we could not find your account.');
            setLoading(false);
          },
          600
        );

      } else {
        if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
          // setError('Invalid email. Please try again.');
          setLoading(true);
          setTimeout(
            function() {
              setError('Sorry, we could not find your account.');
              setLoading(false);
            },
            600
          );
        } else {
          // setError('Password is required.');
          setLoading(true);
          setTimeout(
            function() {
              setError('Sorry, we could not find your account.');
              setLoading(false);
            },
            600
          );
        }

      }
    } else if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
      //setError('Invalid email. Please try again.');
      setLoading(true);
      setTimeout(
        function() {
          setError('Sorry, we could not find your account.');
          setLoading(false);
        },
        600
      );
    } else {
      setLoading(true);
      api.post('/auth/login/', {
        //username: username.toLowerCase(),
        // username: email,
        email: email,
        password: password,
      }).then(() => {
        //window.fathom.trackGoal('VTB5LHCI', 0);
        setTimeout(
          function() {
            setLoading(false);
            onLoginSuccess();
            if (onLoginSuccessRedirect) {
              if (next) {
                navigate(`${next}`);
              } else {
                navigate(`/`);
                //navigate(`/${username.toLowerCase()}`);
                // console.log("window.location.pathname: " + window.location.pathname)
                // if (window.location.pathname === '/') {
                //   window.location.reload()
                // } else {
                //   history.push(`/`);
                // }
              }
            }
          },
          600
        );

      }).catch((error) => {
        let message = '';
        console.log(error)
        if (error.response && error.response.data && error.response.data.non_field_errors) {
          if (error.response.data.email) {
            if (error.response.data.email == "Enter a valid email address.") {
              message = "Invalid email address."
            } else {
              message = error.response.data.email;
            }
          } else {
            message = 'Incorrect username or password.'
          }
        } else {
          message = 'An error occurred. Please try again.';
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
    <form onSubmit={logIn} noValidate>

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
            className={inputFull ? "input-top input-full" : "input-top"}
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
            //autoFocus
            required
            form="novalidateform"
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
            Sign in
          </button>
        }
      </div>
    </form>
  );
};

export default LoginForm;
