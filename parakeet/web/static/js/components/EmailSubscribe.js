import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Link } from "react-router-dom";
import api from '../store/api';
import { store } from '../store';
import { Desktop, Tablet, Mobile, Default } from "./Utilities/Breakpoints";

const renderLoader = () => '';

const EmailSubscribe = () => {
  const loggedIn = store.getState().login.loggedIn;
  const loggedInUser = store.getState().login.user;
  const loggedInUserProfile = store.getState().login.user.profile;
  const submit = useRef();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleChange = (setField) => (event) => {
    setField(event.target.value);
    setError(false);
  }

  const emailSubscribe = (event) => {
    event.preventDefault();
    // Click 'Subscribe' button on EmailSubscribe
    setLoading(true);

    if (!email) {
      if (!email) {
        setLoading(false);
        // setError('Enter a valid email address.');
        // setTimeout(
        //   function() {
        //     setLoading(false);
        //   },
        //   600
        // );
      } else {
        if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
          setError('Invalid email address.');
          setLoading(false);
        }
      }
    } else if ((!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) && (!email.match(/^[a-z0-9]+(?!.*(?:\+{2,}|\-{2,}|\.{2,}))(?:[\.+\-]{0,1}[a-z0-9])*@gmail\.com$/))) {
      setError('Invalid email address.');
      setLoading(false);
    } else {
      setLoading(true);
      api.post('/api/email-subscribe/', {
        email: email,
        website: website, // honeypot — real users leave this empty; bots fill every field
      }).then(() => {
        // onEmailSubscribeSuccess();
        setTimeout(
          function() {
            setLoading(false);
            setSubscribed(true);
          },
          600
        );
      }).catch((error) => {
        let message = '';
        // console.log(error)
        if(error && error.response && error.response.data) {
          if (error.response.data.email) {
            if (error.response.data.email == "A user is already registered with this e-mail address.") {
              message = "That email is already registered."
            } else if (error.response.data.email == "Enter a valid email address.") {
              message = "Invalid email address."
            } else {
              message = error.response.data.email;
            }
          } else if (error.response.data.error.message == "Duplicate key value violates unique constraint") {
            message = ''
            setSubscribed(true);
          } else {
            message = 'An error occured. Please try again.';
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
        event.preventDefault();
        // document.getElementById("submit").click();
        submit.current.click();
      }
    };
    document.addEventListener("keydown", listener);
    return () => {
      document.removeEventListener("keydown", listener);
    };
  }, []);

  return (
    <>
      <div className="email-subscribe">
        <form onSubmit={emailSubscribe} autoComplete="on" noValidate>

          <div className="modal-body">
            <div className="input-container">
              <input
                className={"input-only input-full"}
                type="text"
                name="email"
                autoComplete="on"
                autoCapitalize="off"
                onChange={handleChange(setEmail)}
                value={email}
                maxLength="254"
                //autoFocus
                required
                form="novalidateform"
                //onInvalid={(e) => e.target.setCustomValidity('Email cannot be blank')}
              />
              <div className="floating-label">Enter email</div>
            </div>

            <div style={{ position: 'absolute', left: '-9999px', height: 0, overflow: 'hidden' }} aria-hidden="true">
              <label htmlFor="website-field">Leave this field blank</label>
              <input
                id="website-field"
                type="text"
                name="website"
                tabIndex="-1"
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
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
              <button ref={submit} className={"btn btn-medium btn-full btn-blue btn-submit-subscribe"} type="submit">
                {!subscribed ? "Subscribe" : "Subscribed!"}
              </button>
            }
          </div>
        </form>
      </div>
    </>
  )
};

export default EmailSubscribe;
