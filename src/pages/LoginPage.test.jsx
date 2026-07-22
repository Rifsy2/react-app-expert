import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import LoginPage from './LoginPage';
import { asyncSetAuthUser } from '../states/authUser/slice';

// Mock react-redux
vi.mock('react-redux', () => ({
  useDispatch: vi.fn(),
  useSelector: vi.fn(),
}));

// Mock thunk function
vi.mock('../states/authUser/slice', () => ({
  asyncSetAuthUser: vi.fn(),
}));

describe('LoginPage component', () => {
  const mockDispatch = vi.fn(() => Promise.resolve());

  beforeEach(() => {
    vi.mocked(useDispatch).mockReturnValue(mockDispatch);
    vi.mocked(useSelector).mockReturnValue(null); // Not logged in
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('should render email, password inputs and login button correctly', () => {
    // Act
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    // Assert
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Masuk' })).toBeInTheDocument();
    expect(screen.getByText('DevTalk.')).toBeInTheDocument();
  });

  it('should update input values when user types in email and password', async () => {
    // Act
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');

    await userEvent.type(emailInput, 'john@example.com');
    await userEvent.type(passwordInput, 'password123');

    // Assert
    expect(emailInput).toHaveValue('john@example.com');
    expect(passwordInput).toHaveValue('password123');
  });

  it('should call dispatch with asyncSetAuthUser action on form submission with inputs', async () => {
    // Arrange
    const fakeThunk = () => () => Promise.resolve();
    vi.mocked(asyncSetAuthUser).mockReturnValue(fakeThunk);

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>
    );

    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const loginButton = screen.getByRole('button', { name: 'Masuk' });

    await userEvent.type(emailInput, 'john@example.com');
    await userEvent.type(passwordInput, 'password123');
    await userEvent.click(loginButton);

    // Assert
    expect(asyncSetAuthUser).toHaveBeenCalledWith({
      email: 'john@example.com',
      password: 'password123',
    });
    expect(mockDispatch).toHaveBeenCalled();
  });
});
