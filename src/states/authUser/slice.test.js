import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import authUserReducer, { setAuthUser, unsetAuthUser, asyncSetAuthUser, asyncUnsetAuthUser } from './slice';
import api from '../../utils/api';
import toast from 'react-hot-toast';
import { showLoading, hideLoading } from '../loading/slice';

// Mock modul API dan react-hot-toast
vi.mock('../../utils/api');
vi.mock('react-hot-toast');

describe('authUserReducer', () => {
  it('should return the initial state when given an unknown action', () => {
    const initialState = undefined;
    const action = { type: 'UNKNOWN_ACTION' };
    const nextState = authUserReducer(initialState, action);
    expect(nextState).not.toBeNull();
  });

  it('should return the authUser data when given the setAuthUser action', () => {
    const initialState = null;
    const authUser = {
      id: 'john_doe',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://generated-image-url.jpg',
    };
    const action = setAuthUser(authUser);
    const nextState = authUserReducer(initialState, action);
    expect(nextState).toEqual(authUser);
  });

  it('should return null when given the unsetAuthUser action', () => {
    const initialState = {
      id: 'john_doe',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://generated-image-url.jpg',
    };
    const action = unsetAuthUser();
    const nextState = authUserReducer(initialState, action);
    expect(nextState).toBeNull();
  });
});

describe('asyncSetAuthUser thunk', () => {
  let dispatch;

  beforeEach(() => {
    dispatch = vi.fn();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should dispatch actions correctly when API call is successful', async () => {
    // Arrange
    const credentials = { email: 'john@example.com', password: 'password123' };
    const fakeToken = 'fake-jwt-token';
    const fakeProfile = {
      id: 'john_doe',
      name: 'John Doe',
      email: 'john@example.com',
      avatar: 'https://generated-image-url.jpg',
    };

    api.login.mockResolvedValue(fakeToken);
    api.getOwnProfile.mockResolvedValue(fakeProfile);

    // Act
    const thunk = asyncSetAuthUser(credentials);
    await thunk(dispatch);

    // Assert
    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(api.login).toHaveBeenCalledWith(credentials);
    expect(api.putAccessToken).toHaveBeenCalledWith(fakeToken);
    expect(api.getOwnProfile).toHaveBeenCalled();
    expect(dispatch).toHaveBeenCalledWith(setAuthUser(fakeProfile));
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
  });

  it('should dispatch showLoading, hideLoading and toast error when API call fails', async () => {
    // Arrange
    const credentials = { email: 'john@example.com', password: 'password123' };
    const fakeError = new Error('Login failed');

    api.login.mockRejectedValue(fakeError);

    // Act & Assert
    const thunk = asyncSetAuthUser(credentials);
    await expect(thunk(dispatch)).rejects.toThrow('Login failed');

    expect(dispatch).toHaveBeenCalledWith(showLoading());
    expect(api.login).toHaveBeenCalledWith(credentials);
    expect(toast.error).toHaveBeenCalledWith('Login failed');
    expect(dispatch).toHaveBeenCalledWith(hideLoading());
    expect(dispatch).not.toHaveBeenCalledWith(setAuthUser(expect.any(Object)));
  });
});

describe('asyncUnsetAuthUser thunk', () => {
  it('should dispatch actions and call api correctly', () => {
    // Arrange
    const dispatch = vi.fn();

    // Act
    const thunk = asyncUnsetAuthUser();
    thunk(dispatch);

    // Assert
    expect(api.putAccessToken).toHaveBeenCalledWith('');
    expect(dispatch).toHaveBeenCalledWith(unsetAuthUser());
  });
});
