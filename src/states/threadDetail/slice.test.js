import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import threadDetailReducer, {
  receiveThreadDetail,
  clearThreadDetail,
  addComment,
  asyncReceiveThreadDetail,
  asyncCreateComment,
} from './slice';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { showLoading, hideLoading } from '../loading/slice';

vi.mock('../../utils/api');
vi.mock('react-hot-toast');

describe('threadDetailReducer', () => {
  it('should return initial state when given unknown action', () => {
    const nextState = threadDetailReducer(undefined, { type: 'UNKNOWN_ACTION' });
    expect(nextState).toBeNull();
  });

  it('should set threadDetail when receiveThreadDetail action is dispatched', () => {
    const initialState = null;
    const detail = { id: 'thread-1', title: 'Detail Thread', comments: [] };
    const action = receiveThreadDetail(detail);
    const nextState = threadDetailReducer(initialState, action);
    expect(nextState).toEqual(detail);
  });

  it('should set state to null when clearThreadDetail action is dispatched', () => {
    const initialState = { id: 'thread-1', title: 'Detail Thread', comments: [] };
    const action = clearThreadDetail();
    const nextState = threadDetailReducer(initialState, action);
    expect(nextState).toBeNull();
  });

  it('should prepend a new comment to the comments array when addComment action is dispatched', () => {
    const initialState = {
      id: 'thread-1',
      title: 'Detail Thread',
      comments: [
        { id: 'comment-1', content: 'Old comment' },
      ],
    };
    const newComment = { id: 'comment-2', content: 'New comment' };
    const action = addComment(newComment);
    const nextState = threadDetailReducer(initialState, action);

    expect(nextState.comments).toEqual([newComment, { id: 'comment-1', content: 'Old comment' }]);
  });
});

describe('threadDetail thunks', () => {
  let dispatch;

  beforeEach(() => {
    dispatch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('asyncReceiveThreadDetail', () => {
    it('should dispatch actions correctly when API fetch is successful', async () => {
      const fakeDetail = { id: 'thread-1', title: 'Detail Thread', comments: [] };
      api.getThreadDetail.mockResolvedValue(fakeDetail);

      const thunk = asyncReceiveThreadDetail('thread-1');
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenCalledWith(clearThreadDetail());
      expect(api.getThreadDetail).toHaveBeenCalledWith('thread-1');
      expect(dispatch).toHaveBeenCalledWith(receiveThreadDetail(fakeDetail));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });

    it('should dispatch showLoading, hideLoading, clearThreadDetail, and toast error when API fetch fails', async () => {
      const fakeError = new Error('Fetching detail failed');
      api.getThreadDetail.mockRejectedValue(fakeError);

      const thunk = asyncReceiveThreadDetail('thread-1');
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(dispatch).toHaveBeenCalledWith(clearThreadDetail());
      expect(toast.error).toHaveBeenCalledWith('Fetching detail failed');
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });
  });

  describe('asyncCreateComment', () => {
    it('should dispatch actions and return comment when creation is successful', async () => {
      const input = { threadId: 'thread-1', content: 'Super comment' };
      const fakeComment = { id: 'comment-2', content: 'Super comment', createdAt: '2026-07-22T00:00:00.000Z' };

      api.createComment.mockResolvedValue(fakeComment);

      const thunk = asyncCreateComment(input);
      const result = await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(api.createComment).toHaveBeenCalledWith(input);
      expect(dispatch).toHaveBeenCalledWith(addComment(fakeComment));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
      expect(result).toEqual(fakeComment);
    });

    it('should dispatch showLoading, hideLoading, and toast error when creation fails', async () => {
      const input = { threadId: 'thread-1', content: 'Super comment' };
      const fakeError = new Error('Comment failed');

      api.createComment.mockRejectedValue(fakeError);

      const thunk = asyncCreateComment(input);
      await expect(thunk(dispatch)).rejects.toThrow('Comment failed');

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(api.createComment).toHaveBeenCalledWith(input);
      expect(toast.error).toHaveBeenCalledWith('Comment failed');
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });
  });
});
