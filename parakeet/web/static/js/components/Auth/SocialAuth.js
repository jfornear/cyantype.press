import React, { useEffect, lazy, Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import { Link } from "react-router-dom";
import api from '../../store/api';
//import Cookies from 'js-cookie';

const renderLoader = () => '';

const SocialAuth = ({socialAuthButtonText}) => {
  // const isProduction = process.env.NODE_ENV == 'production' ? true : false;
  if (!process.env.NODE_ENV || process.env.NODE_ENV === 'development') {
    var githubClientId = '39dc60f2481754082505';
    // var twitterClientId = 'SGUta09laURlMmtVQ2UzNk9NVVQ6MTpjaQ';
    // var googleClientId = '254883320983-f3kicf2rt4qj518br2340u1r333n37pi.apps.googleusercontent.com';
    if (window.location.hostname == 'localhost') {
      var redirectDomain = 'http://localhost:8000'
    } else if (window.location.hostname == '127.0.0.1') {
      var redirectDomain = 'http://127.0.0.1:8000'
    } else {
      var redirectDomain = 'https://2e9db7289376.ngrok.io';
    }
  } else {
    var githubClientId = '8c5f938e8fec9ff9a09f';
    // var twitterClientId = 'bmptTVJ0RHFpV0pVOWtRYnpCUWg6MTpjaQ';
    // var googleClientId = '481856468744-l8ndlrkpdthgq3rlgr150ikoohuo8iil.apps.googleusercontent.com';
    var redirectDomain = 'https://learndjangoreact.com';
  }

  // const search = useLocation().search;
  // const next = new URLSearchParams(search).get('next');
  // if (next) {
  //   var nextURL = new URL(decodeURI(next)).pathname
  //   var nextRedirect = '&next=' + redirectDomain + nextURL;
  // } else {
  //   var nextRedirect = ''
  // }

  const github = 'https://github.com/login/oauth/authorize?client_id=' + githubClientId + '&scope=user:email';
  // const twitter = 'https://api.twitter.com/oauth/authenticate?oauth_token=AAAAAAAAAAAAAAAAAAAAAOUNdgEAAAAADzrs8lhQo8AUpeVC4%2FhclHWOit4%3DmT43KBXYXUG9d0aiZB0LE7Z84BKzdNKODRFqzMnIuUdZW0AURX&oauth_callback=' + encodeURIComponent('https://fc4be516eaf0.ngrok.io/accounts/twitter/login/callback/');
  // const google = 'https://accounts.google.com/o/oauth2/v2/auth?redirect_uri=' + redirectDomain + '/accounts/google/login/callback/&prompt=consent&response_type=code&client_id=' + googleClientId + '&scope=email';


  return (

    <>
      <div className="modal-socials">
        <a href={github} className="btn btn-social btn-social-full">
          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{'width':'18px','height':'18px','marginRight':'-18px','marginTop':'-1px'}}><path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path></svg>
          {socialAuthButtonText} with GitHub
        </a>

        {/*<a href={github} className="btn btn-social">
          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg" style={{'width':'18px','height':'18px','marginRight':'6px','marginTop':'-1px'}}><path fillRule="evenodd" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z"></path></svg>
          GitHub
        </a>*/}
        {/*<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" style={{'width':'18px','height':'18px','marginRight':'6px','marginTop':'-1px'}}><path fill="#E24329" d="M24,46.1l8.8-27.2H15.2L24,46.1L24,46.1z" style={{'width':'32px','height':'32px','marginLeft':'-8px'}}></path><path fill="#FC6D26" d="M24,46.1l-8.8-27.2H2.8L24,46.1L24,46.1z"></path><path fill="#FCA326" d="M2.8,18.9l-2.7,8.3c-0.2,0.8,0,1.6,0.7,2L24,46.1L2.8,18.9L2.8,18.9z"></path><path fill="#E24329" d="M2.8,18.9h12.4L9.8,2.5c-0.3-0.8-1.5-0.8-1.7,0L2.8,18.9L2.8,18.9z"></path><path fill="#FC6D26" d="M24,46.1l8.8-27.2h12.4L24,46.1L24,46.1z"></path><path fill="#FCA326" d="M45.2,18.9l2.7,8.3c0.2,0.8,0,1.6-0.7,2L24,46.1L45.2,18.9L45.2,18.9z"></path><path fill="#E24329" d="M45.2,18.9H32.8l5.3-16.4c0.3-0.8,1.5-0.8,1.7,0L45.2,18.9L45.2,18.9z"></path></svg>
        GitLab*/}
        {/*<a href={google} className="btn btn-social">
          <svg width="25" height="25" viewBox="5 5 35 35" xmlns="http://www.w3.org/2000/svg" style={{'width':'29px','height':'29px','marginLeft':'-7px','marginTop':'-7px','marginRight':'-2px'}}><g fill="none" fillRule="evenodd"><path d="M31.64 23.205c0-.639-.057-1.252-.164-1.841H23v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#FFFFFF"></path><path d="M23 32c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711h-3.007v2.332A8.997 8.997 0 0 0 23 32z" fill="#FFFFFF"></path><path d="M17.964 24.71a5.41 5.41 0 0 1-.282-1.71c0-.593.102-1.17.282-1.71v-2.332h-3.007A8.996 8.996 0 0 0 14 23c0 1.452.348 2.827.957 4.042l3.007-2.332z" fill="#FFFFFF"></path><path d="M23 17.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C27.463 14.891 25.426 14 23 14a8.997 8.997 0 0 0-8.043 4.958l3.007 2.332c.708-2.127 2.692-3.71 5.036-3.71z" fill="#FFFFFF"></path><path d="M14 14h18v18H14V14z"></path></g></svg>
          Google
        </a>*/}
        <div className="modal-or-container">
          <div className="modal-or-left"></div>
          <div className="modal-or">OR</div>
          <div className="modal-or-right"></div>
        </div>
      </div>
    </>
  )
};

export default SocialAuth;
