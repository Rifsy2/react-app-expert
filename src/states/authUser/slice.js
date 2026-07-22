import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import { showLoading, hideLoading } from '../loading/slice';

const authUserSlice = createSlice({
  name: 'authUser',
  initialState: null,
  reducers: {
    setAuthUser: (state, action) => action.payload,
    unsetAuthUser: () => null,
  },
});

export const { setAuthUser, unsetAuthUser } = authUserSlice.actions;

export const asyncSetAuthUser = ({ email, password }) => async (dispatch) => {
  dispatch(showLoading());
  try {
    const token = await api.login({ email, password });
    api.putAccessToken(token);
    const authUser = await api.getOwnProfile();
    dispatch(setAuthUser(authUser));
  } catch (error) {
    toast.error(error.message);
    throw error;
  } finally {
    dispatch(hideLoading());
  }
};

export const asyncUnsetAuthUser = () => (dispatch) => {
  api.putAccessToken('');
  dispatch(unsetAuthUser());
};

export default authUserSlice.reducer;
