import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import leaderboardsReducer, { receiveLeaderboards, asyncReceiveLeaderboards } from './slice';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { showLoading, hideLoading } from '../loading/slice';

vi.mock('../../utils/api');
vi.mock('react-hot-toast');

describe('leaderboardsReducer', () => {
  it('should return initial state when given unknown action', () => {
    const nextState = leaderboardsReducer(undefined, { type: 'UNKNOWN_ACTION' });
    expect(nextState).toEqual([]);
  });

  it('should store leaderboards when receiveLeaderboards action is dispatched', () => {
    const initialState = [];
    const leaderboards = [
      { user: { id: 'user-1', name: 'User 1' }, score: 10 },
    ];
    const action = receiveLeaderboards(leaderboards);
    const nextState = leaderboardsReducer(initialState, action);

    expect(nextState).toEqual(leaderboards);
  });
});

describe('asyncReceiveLeaderboards thunk', () => {
  let dispatch;

  beforeEach(() => {
    dispatch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should dispatch actions correctly when API fetch is successful', async () => {
    const fakeLeaderboards = [
      { user: { id: 'user-1', name: 'User 1' }, score: 10 },
    ];
    api.getLeaderboards.mockResolvedValue(fakeLeaderboards);

    const thunk = asyncReceiveLeaderboards();
    await thunk(dispatch);

    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(api.getLeaderboards).toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalledWith(receiveLeaderboards(fakeLeaderboards));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should dispatch showLoading, hideLoading and toast error when API fetch fails', async () => {
    const fakeError = new Error('Fetching leaderboards failed');
    api.getLeaderboards.mockRejectedValue(fakeError);

    const thunk = asyncReceiveLeaderboards();
    await thunk(dispatch);

    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(api.getLeaderboards).toHaveBeenCalled();
    expect(toast.error).toHaveBeenCalledWith('Fetching leaderboards failed');
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });
});
