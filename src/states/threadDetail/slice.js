import { createSlice } from '@reduxjs/toolkit';
import toast from 'react-hot-toast';
import api from '../../utils/api';
import { showLoading, hideLoading } from '../loading/slice';

const threadDetailSlice = createSlice({
  name: 'threadDetail',
  initialState: null,
  reducers: {
    receiveThreadDetail: (state, action) => action.payload,
    clearThreadDetail: () => null,
    addComment: (state, action) => {
      if (state) {
        state.comments = [action.payload, ...state.comments];
      }
    },
    toggleUpvoteThreadDetail: (state, action) => {
      const { userId } = action.payload;
      if (state) {
        if (state.upVotesBy.includes(userId)) {
          state.upVotesBy = state.upVotesBy.filter((id) => id !== userId);
        } else {
          state.upVotesBy.push(userId);
          state.downVotesBy = state.downVotesBy.filter((id) => id !== userId);
        }
      }
    },
    toggleDownvoteThreadDetail: (state, action) => {
      const { userId } = action.payload;
      if (state) {
        if (state.downVotesBy.includes(userId)) {
          state.downVotesBy = state.downVotesBy.filter((id) => id !== userId);
        } else {
          state.downVotesBy.push(userId);
          state.upVotesBy = state.upVotesBy.filter((id) => id !== userId);
        }
      }
    },
    toggleUpvoteComment: (state, action) => {
      const { commentId, userId } = action.payload;
      if (state) {
        const comment = state.comments.find((c) => c.id === commentId);
        if (comment) {
          if (comment.upVotesBy.includes(userId)) {
            comment.upVotesBy = comment.upVotesBy.filter((id) => id !== userId);
          } else {
            comment.upVotesBy.push(userId);
            comment.downVotesBy = comment.downVotesBy.filter((id) => id !== userId);
          }
        }
      }
    },
    toggleDownvoteComment: (state, action) => {
      const { commentId, userId } = action.payload;
      if (state) {
        const comment = state.comments.find((c) => c.id === commentId);
        if (comment) {
          if (comment.downVotesBy.includes(userId)) {
            comment.downVotesBy = comment.downVotesBy.filter((id) => id !== userId);
          } else {
            comment.downVotesBy.push(userId);
            comment.upVotesBy = comment.upVotesBy.filter((id) => id !== userId);
          }
        }
      }
    },
  },
});

export const {
  receiveThreadDetail,
  clearThreadDetail,
  addComment,
  toggleUpvoteThreadDetail,
  toggleDownvoteThreadDetail,
  toggleUpvoteComment,
  toggleDownvoteComment,
} = threadDetailSlice.actions;

export const asyncReceiveThreadDetail = (threadId) => async (dispatch) => {
  dispatch(showLoading());
  dispatch(clearThreadDetail());
  try {
    const threadDetail = await api.getThreadDetail(threadId);
    dispatch(receiveThreadDetail(threadDetail));
  } catch (error) {
    toast.error(error.message);
  } finally {
    dispatch(hideLoading());
  }
};

export const asyncCreateComment = ({ threadId, content }) => async (dispatch) => {
  dispatch(showLoading());
  try {
    const comment = await api.createComment({ threadId, content });
    dispatch(addComment(comment));
    return comment;
  } catch (error) {
    toast.error(error.message);
    throw error;
  } finally {
    dispatch(hideLoading());
  }
};

export const asyncToggleUpvoteThreadDetail = () => async (dispatch, getState) => {
  const { authUser, threadDetail } = getState();
  if (!authUser) {
    toast.error('Silakan login terlebih dahulu untuk memberikan suara.');
    return;
  }
  if (!threadDetail) return;

  const userId = authUser.id;
  const isUpvoted = threadDetail.upVotesBy.includes(userId);
  const prevThreadDetail = threadDetail;

  dispatch(toggleUpvoteThreadDetail({ userId }));

  try {
    if (isUpvoted) {
      await api.neutralizeThreadVote(threadDetail.id);
    } else {
      await api.upVoteThread(threadDetail.id);
    }
  } catch (error) {
    toast.error(error.message);
    dispatch(receiveThreadDetail(prevThreadDetail));
  }
};

export const asyncToggleDownvoteThreadDetail = () => async (dispatch, getState) => {
  const { authUser, threadDetail } = getState();
  if (!authUser) {
    toast.error('Silakan login terlebih dahulu untuk memberikan suara.');
    return;
  }
  if (!threadDetail) return;

  const userId = authUser.id;
  const isDownvoted = threadDetail.downVotesBy.includes(userId);
  const prevThreadDetail = threadDetail;

  dispatch(toggleDownvoteThreadDetail({ userId }));

  try {
    if (isDownvoted) {
      await api.neutralizeThreadVote(threadDetail.id);
    } else {
      await api.downVoteThread(threadDetail.id);
    }
  } catch (error) {
    toast.error(error.message);
    dispatch(receiveThreadDetail(prevThreadDetail));
  }
};

export const asyncToggleUpvoteComment = (commentId) => async (dispatch, getState) => {
  const { authUser, threadDetail } = getState();
  if (!authUser) {
    toast.error('Silakan login terlebih dahulu untuk memberikan suara.');
    return;
  }
  if (!threadDetail) return;

  const userId = authUser.id;
  const comment = threadDetail.comments.find((c) => c.id === commentId);
  if (!comment) return;

  const isUpvoted = comment.upVotesBy.includes(userId);
  const prevThreadDetail = threadDetail;

  dispatch(toggleUpvoteComment({ commentId, userId }));

  try {
    if (isUpvoted) {
      await api.neutralizeCommentVote(threadDetail.id, commentId);
    } else {
      await api.upVoteComment(threadDetail.id, commentId);
    }
  } catch (error) {
    toast.error(error.message);
    dispatch(receiveThreadDetail(prevThreadDetail));
  }
};

export const asyncToggleDownvoteComment = (commentId) => async (dispatch, getState) => {
  const { authUser, threadDetail } = getState();
  if (!authUser) {
    toast.error('Silakan login terlebih dahulu untuk memberikan suara.');
    return;
  }
  if (!threadDetail) return;

  const userId = authUser.id;
  const comment = threadDetail.comments.find((c) => c.id === commentId);
  if (!comment) return;

  const isDownvoted = comment.downVotesBy.includes(userId);
  const prevThreadDetail = threadDetail;

  dispatch(toggleDownvoteComment({ commentId, userId }));

  try {
    if (isDownvoted) {
      await api.neutralizeCommentVote(threadDetail.id, commentId);
    } else {
      await api.downVoteComment(threadDetail.id, commentId);
    }
  } catch (error) {
    toast.error(error.message);
    dispatch(receiveThreadDetail(prevThreadDetail));
  }
};

export default threadDetailSlice.reducer;
