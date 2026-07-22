import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import { showLoading, hideLoading } from '../loading/slice';

const usersSlice = createSlice({
  name: 'users',
  initialState: [],
  reducers: {
    receiveUsers: (state, action) => action.payload,
  },
});

export const { receiveUsers } = usersSlice.actions;

export const asyncRegisterUser = ({ name, email, password }) => async (dispatch) => {
  dispatch(showLoading());
  try {
    await api.register({ name, email, password });
  } catch (error) {
    toast.error(error.message);
    throw error;
  } finally {
    dispatch(hideLoading());
  }
};

export default usersSlice.reducer;
