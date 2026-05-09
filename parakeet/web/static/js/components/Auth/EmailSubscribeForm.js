import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../store/api';
import Toast from "../Utilities/Toast";

const EmailSubscribeForm = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastText, setToastText] = useState('');

  const handleChange = (setField) => (event) => {
    setField(event.target.value);
    setError(false);
  }

  const emailSubscribe = (event) => {
    event.preventDefault();
    setError(null);
    if (!email) {
      setLoading(true);
      setTimeout(
        function() {
          setError('Please enter your email address.');
          setLoading(false);
        },
        600
      );
    } else if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
      setLoading(true);
      setTimeout(
        function() {
          setError('Invalid email. Please try again');
          setLoading(false);
        },
        600
      );
    } else {
      setLoading(true);
      api.post('/api/email-subscribe', {
        email: email,
      }).then(() => {
        setTimeout(
          function() {
            setLoading(false);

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
    <form onSubmit={emailSubscribe} noValidate>

      <div className="modal-body">
        <div className="input-container">
          <input
            className={"input-only input-full"}
            type="text"
            name="email"
            autoComplete="off"
            autoCapitalize="off"
            onChange={handleChange(setEmail)}
            value={email}
            maxLength="254"
            required
            form="novalidateform"
            //onInvalid={(e) => e.target.setCustomValidity('Email cannot be blank')}
          />
          <div className="floating-label">Enter email</div>
        </div>

        {error &&
          <div className={"helper-text helper-text-full"}>
            <div className="errors">
              {error}
            </div>
          </div>
        }
      </div>
      <div className="modal-buttons">
        {loading ?
          <button className={"btn btn-medium btn-full btn-blue"} type="submit">
            <div className="btn-loading">Loading...</div>
          </button>
        :
          <button id="submit" className={"btn btn-medium btn-full btn-blue"} type="submit">
            Subscribe
          </button>
        }
      </div>
    </form>
  );
};

export default EmailSubscribeForm;
