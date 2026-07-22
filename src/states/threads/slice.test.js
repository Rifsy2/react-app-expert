import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import threadsReducer, {
  receiveThreads,
  createThread,
  toggleUpvoteThread,
  toggleDownvoteThread,
  asyncPopulateUsersAndThreads,
  asyncCreateThread,
} from './slice';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { receiveUsers } from '../users/slice';
import { showLoading, hideLoading } from '../loading/slice';

vi.mock('../../utils/api');
vi.mock('react-hot-toast');

describe('threadsReducer', () => {
  it('should return initial state when given unknown action', () => {
    const nextState = threadsReducer(undefined, { type: 'UNKNOWN_ACTION' });
    expect(nextState).toEqual([]);
  });

  it('should store threads when receiveThreads action is dispatched', () => {
    const initialState = [];
    const threads = [
      { id: 'thread-1', title: 'Thread 1', body: 'Body 1', upVotesBy: [], downVotesBy: [] },
    ];
    const action = receiveThreads(threads);
    const nextState = threadsReducer(initialState, action);
    expect(nextState).toEqual(threads);
  });

  it('should prepend new thread to state when createThread action is dispatched', () => {
    const initialState = [
      { id: 'thread-1', title: 'Thread 1', body: 'Body 1', upVotesBy: [], downVotesBy: [] },
    ];
    const newThread = { id: 'thread-2', title: 'Thread 2', body: 'Body 2', upVotesBy: [], downVotesBy: [] };
    const action = createThread(newThread);
    const nextState = threadsReducer(initialState, action);
    expect(nextState).toEqual([newThread, ...initialState]);
  });

  it('should add userId to upVotesBy and remove from downVotesBy when toggleUpvoteThread is dispatched and user has not upvoted yet', () => {
    const initialState = [
      {
        id: 'thread-1',
        title: 'Thread 1',
        body: 'Body 1',
        upVotesBy: [],
        downVotesBy: ['user-1'],
      },
    ];
    const action = toggleUpvoteThread({ threadId: 'thread-1', userId: 'user-1' });
    const nextState = threadsReducer(initialState, action);

    expect(nextState[0].upVotesBy).toContain('user-1');
    expect(nextState[0].downVotesBy).not.toContain('user-1');
  });

  it('should remove userId from upVotesBy when toggleUpvoteThread is dispatched and user has already upvoted', () => {
    const initialState = [
      {
        id: 'thread-1',
        title: 'Thread 1',
        body: 'Body 1',
        upVotesBy: ['user-1'],
        downVotesBy: [],
      },
    ];
    const action = toggleUpvoteThread({ threadId: 'thread-1', userId: 'user-1' });
    const nextState = threadsReducer(initialState, action);

    expect(nextState[0].upVotesBy).not.toContain('user-1');
  });

  it('should add userId to downVotesBy and remove from upVotesBy when toggleDownvoteThread is dispatched and user has not downvoted yet', () => {
    const initialState = [
      {
        id: 'thread-1',
        title: 'Thread 1',
        body: 'Body 1',
        upVotesBy: ['user-1'],
        downVotesBy: [],
      },
    ];
    const action = toggleDownvoteThread({ threadId: 'thread-1', userId: 'user-1' });
    const nextState = threadsReducer(initialState, action);

    expect(nextState[0].downVotesBy).toContain('user-1');
    expect(nextState[0].upVotesBy).not.toContain('user-1');
  });
});

describe('threads thunks', () => {
  let dispatch;

  beforeEach(() => {
    dispatch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('asyncPopulateUsersAndThreads', () => {
    it('should dispatch actions correctly when API fetch is successful', async () => {
      const fakeUsers = [{ id: 'user-1', name: 'User 1' }];
      const fakeThreads = [{ id: 'thread-1', title: 'Thread 1' }];

      api.getAllUsers.mockResolvedValue(fakeUsers);
      api.getAllThreads.mockResolvedValue(fakeThreads);

      const thunk = asyncPopulateUsersAndThreads();
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(api.getAllUsers).toHaveBeenCalled();
      expect(api.getAllThreads).toHaveBeenCalled();
      expect(dispatch).toHaveBeenCalledWith(receiveUsers(fakeUsers));
      expect(dispatch).toHaveBeenCalledWith(receiveThreads(fakeThreads));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });

    it('should dispatch showLoading, hideLoading and toast error when API fetch fails', async () => {
      const fakeError = new Error('Fetching failed');
      api.getAllUsers.mockRejectedValue(fakeError);

      const thunk = asyncPopulateUsersAndThreads();
      await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(toast.error).toHaveBeenCalledWith('Fetching failed');
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });
  });

  describe('asyncCreateThread', () => {
    it('should dispatch actions and return thread when creation is successful', async () => {
      const input = { title: 'New Thread', body: 'New Body', category: 'react' };
      const fakeThread = { id: 'thread-3', ...input };

      api.createThread.mockResolvedValue(fakeThread);

      const thunk = asyncCreateThread(input);
      const result = await thunk(dispatch);

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(api.createThread).toHaveBeenCalledWith(input);
      expect(dispatch).toHaveBeenCalledWith(createThread(fakeThread));
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
      expect(result).toEqual(fakeThread);
    });

    it('should dispatch showLoading, hideLoading, and toast error when creation fails', async () => {
      const input = { title: 'New Thread', body: 'New Body', category: 'react' };
      const fakeError = new Error('Creation failed');

      api.createThread.mockRejectedValue(fakeError);

      const thunk = asyncCreateThread(input);
      await expect(thunk(dispatch)).rejects.toThrow('Creation failed');

      expect(dispatch).toHaveBeenCalledWith(showLoading());
      expect(api.createThread).toHaveBeenCalledWith(input);
      expect(toast.error).toHaveBeenCalledWith('Creation failed');
      expect(dispatch).toHaveBeenCalledWith(hideLoading());
    });
  });
});
