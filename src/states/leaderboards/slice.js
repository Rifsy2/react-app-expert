import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import { showLoading, hideLoading } from '../loading/slice';

const leaderboardsSlice = createSlice({
  name: 'leaderboards',
  initialState: [],
  reducers: {
    receiveLeaderboards: (state, action) => action.payload,
  },
});

export const { receiveLeaderboards } = leaderboardsSlice.actions;

export const asyncReceiveLeaderboards = () => async (dispatch) => {
  dispatch(showLoading());
  try {
    const leaderboards = await api.getLeaderboards();
    dispatch(receiveLeaderboards(leaderboards));
  } catch (error) {
    toast.error(error.message);
  } finally {
    dispatch(hideLoading());
  }
};

export default leaderboardsSlice.reducer;
