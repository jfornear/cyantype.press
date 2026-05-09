import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../../store/api';
import { Link } from "react-router-dom";

const renderLoader = () => '';



const AuthProviderConnect = ({provider, onConnectSuccess}) => {
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    // const next = params.get('next');

    api.post(`/auth/${provider}/connect/`, {
      code: decodeURIComponent(code),
      provider: provider,
    }).then(() => {
      //alert('authenticated!')
      onConnectSuccess();
      // navigate(`/complete-profile?source=${provider}`);
    }).catch((error) => {
      //console.log(error)
      //alert('error!')
      let message = '';
      if (error.response && error.response.data && error.response.data.non_field_errors) {
        if (error.response.data.non_field_errors == "User is already registered with this e-mail address.") {
          alert('User is already registered with this e-mail address.')
          navigate(`/login`);
        }
      }
      navigate(`/join`);
    });
  }, []);

  return (
    <>
      <div className="cover">
      </div>
    </>
  )
};

export default AuthProviderConnect;
