import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import { receiveUsers } from '../users/slice';
import { showLoading, hideLoading } from '../loading/slice';

const threadsSlice = createSlice({
  name: 'threads',
  initialState: [],
  reducers: {
    receiveThreads: (state, action) => action.payload,
    createThread: (state, action) => [action.payload, ...state],
    toggleUpvoteThread: (state, action) => {
      const { threadId, userId } = action.payload;
      const thread = state.find((t) => t.id === threadId);
      if (thread) {
        if (thread.upVotesBy.includes(userId)) {
          thread.upVotesBy = thread.upVotesBy.filter((id) => id !== userId);
        } else {
          thread.upVotesBy.push(userId);
          thread.downVotesBy = thread.downVotesBy.filter((id) => id !== userId);
        }
      }
    },
    toggleDownvoteThread: (state, action) => {
      const { threadId, userId } = action.payload;
      const thread = state.find((t) => t.id === threadId);
      if (thread) {
        if (thread.downVotesBy.includes(userId)) {
          thread.downVotesBy = thread.downVotesBy.filter((id) => id !== userId);
        } else {
          thread.downVotesBy.push(userId);
          thread.upVotesBy = thread.upVotesBy.filter((id) => id !== userId);
        }
      }
    },
  },
});

export const { receiveThreads, createThread, toggleUpvoteThread, toggleDownvoteThread } = threadsSlice.actions;

export const asyncPopulateUsersAndThreads = () => async (dispatch) => {
  dispatch(showLoading());
  try {
    const users = await api.getAllUsers();
    const threads = await api.getAllThreads();

    dispatch(receiveUsers(users));
    dispatch(receiveThreads(threads));
  } catch (error) {
    toast.error(error.message);
  } finally {
    dispatch(hideLoading());
  }
};

export const asyncCreateThread = ({ title, body, category }) => async (dispatch) => {
  dispatch(showLoading());
  try {
    const thread = await api.createThread({ title, body, category });
    dispatch(createThread(thread));
    return thread;
  } catch (error) {
    toast.error(error.message);
    throw error;
  } finally {
    dispatch(hideLoading());
  }
};

export const asyncToggleUpvoteThread = (threadId) => async (dispatch, getState) => {
  const { authUser, threads } = getState();
  if (!authUser) {
    toast.error('Silakan login terlebih dahulu untuk memberikan suara.');
    return;
  }

  const userId = authUser.id;
  const thread = threads.find((t) => t.id === threadId);
  const isUpvoted = thread?.upVotesBy.includes(userId);

  // Store pre-update state for rollback
  const prevThreads = threads;

  // Optimistic update
  dispatch(toggleUpvoteThread({ threadId, userId }));

  try {
    if (isUpvoted) {
      await api.neutralizeThreadVote(threadId);
    } else {
      await api.upVoteThread(threadId);
    }
  } catch (error) {
    toast.error(error.message);
    // Rollback to original state
    dispatch(receiveThreads(prevThreads));
  }
};

export const asyncToggleDownvoteThread = (threadId) => async (dispatch, getState) => {
  const { authUser, threads } = getState();
  if (!authUser) {
    toast.error('Silakan login terlebih dahulu untuk memberikan suara.');
    return;
  }

  const userId = authUser.id;
  const thread = threads.find((t) => t.id === threadId);
  const isDownvoted = thread?.downVotesBy.includes(userId);

  // Store pre-update state for rollback
  const prevThreads = threads;

  // Optimistic update
  dispatch(toggleDownvoteThread({ threadId, userId }));

  try {
    if (isDownvoted) {
      await api.neutralizeThreadVote(threadId);
    } else {
      await api.downVoteThread(threadId);
    }
  } catch (error) {
    toast.error(error.message);
    // Rollback to original state
    dispatch(receiveThreads(prevThreads));
  }
};

export default threadsSlice.reducer;
