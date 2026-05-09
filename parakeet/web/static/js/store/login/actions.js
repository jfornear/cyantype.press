import api from '../api';
import api2 from '../api2';

export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';
export const LOGOUT_REQUEST = 'LOGOUT_REQUEST';
export const LOGOUT_SUCCESS = 'LOGOUT_SUCCESS';
export const LOGOUT_FAILURE = 'LOGOUT_FAILURE';
export const STORE_USER = 'STORE_USER';
export const FORGOT_PASSWORD_SUCCESS = 'FORGOT_PASSWORD_SUCCESS';
export const FORGOT_PASSWORD_FAILURE = 'FORGOT_PASSWORD_FAILURE';
export const COMPLETE_PROFILE_REQUEST = 'COMPLETE_PROFILE_REQUEST';
export const COMPLETE_PROFILE_SUCCESS = 'COMPLETE_PROFILE_SUCCESS';
export const COMPLETE_PROFILE_FAILURE = 'COMPLETE_PROFILE_FAILURE';
export const UPDATE_USER = 'UPDATE_USER';

export const logIn = () => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    const { data: responseBody } = await api.get('/api/users/self/');
    dispatch({
      type: STORE_USER,
      user: responseBody,
    });
    dispatch({
      type: LOGIN_SUCCESS,
    });
  } catch {
    dispatch({ type: LOGIN_FAILURE });
  }
};

export const logOut = () => async (dispatch) => {
  dispatch({ type: LOGOUT_SUCCESS });
  try {
    const { data: responseBody } = await api.post('/auth/logout/');
    dispatch({
      type: STORE_USER,
      user: [],
    });
    dispatch({
      type: STORE_POSTS,
      posts: [],
    });
    dispatch({
      type: LOGOUT_SUCCESS,
    });
  } catch {
    dispatch({ type: LOGOUT_FAILURE });
  }
};

export const forgotPassword = (form) => async (dispatch) => {
  dispatch({ type: FORGOT_PASSWORD_SUCCESS });
  try {
    const { data: responseBody } = await api.post('/auth/password/reset/', form);
    dispatch({
      type: FORGOT_PASSWORD_SUCCESS,
    });
  } catch {
    dispatch({ type: FORGOT_PASSWORD_FAILURE });
  }
};

export const resetPassword = (form) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  try {
    const { data: responseBody } = await api.get('/api/users/self/');
    dispatch({
      type: STORE_USER,
      user: responseBody,
    });
    dispatch({
      type: LOGIN_SUCCESS,
    });
  } catch {
    dispatch({ type: LOGIN_FAILURE });
  }
};

export const completeProfile = (form) => async (dispatch) => {
  dispatch({ type: COMPLETE_PROFILE_REQUEST });
  try {
    const { data: responseBodyEditProfile } = await api2.patch('/api/edit-profile/', form);
    const { data: responseBodyUsersSelf } = await api.get('/api/users/self/');
    // const { data: responseBody } = await api.get('/api/users/posts/recent/');
    // console.log("responseBody: " + responseBody)
    dispatch({
      type: COMPLETE_PROFILE_SUCCESS,
    });
    dispatch({
      type: UPDATE_USER,
      user: responseBodyUsersSelf,
    });
    // dispatch({
    //   type: STORE_POSTS,
    //   posts: responseBody,
    // });
  } catch {
    dispatch({ type: COMPLETE_PROFILE_FAILURE });
  }
};
