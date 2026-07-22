import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import RegisterPage from './RegisterPage';
import { asyncRegisterUser } from '../states/users/slice';

// Mock react-redux
vi.mock('react-redux', () => ({
  useDispatch: vi.fn(),
  useSelector: vi.fn(),
}));

// Mock thunk function
vi.mock('../states/users/slice', () => ({
  asyncRegisterUser: vi.fn(),
}));

describe('RegisterPage component', () => {
  const mockDispatch = vi.fn(() => Promise.resolve());

  beforeEach(() => {
    vi.mocked(useDispatch).mockReturnValue(mockDispatch);
    vi.mocked(useSelector).mockReturnValue(null); // Not logged in
    vi.stubGlobal('alert', vi.fn());
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it('should render name, email, password inputs and register button correctly', () => {
    // Act
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    // Assert
    expect(screen.getByLabelText('Nama Lengkap')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Daftar' })).toBeInTheDocument();
    expect(screen.getByText('Daftar Akun')).toBeInTheDocument();
  });

  it('should update input values when user types in name, email and password', async () => {
    // Act
    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText('Nama Lengkap');
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');

    await userEvent.type(nameInput, 'John Doe');
    await userEvent.type(emailInput, 'john@example.com');
    await userEvent.type(passwordInput, 'password123');

    // Assert
    expect(nameInput).toHaveValue('John Doe');
    expect(emailInput).toHaveValue('john@example.com');
    expect(passwordInput).toHaveValue('password123');
  });

  it('should call dispatch with asyncRegisterUser action on form submission with inputs', async () => {
    // Arrange
    const fakeThunk = () => () => Promise.resolve();
    vi.mocked(asyncRegisterUser).mockReturnValue(fakeThunk);

    render(
      <MemoryRouter>
        <RegisterPage />
      </MemoryRouter>
    );

    const nameInput = screen.getByLabelText('Nama Lengkap');
    const emailInput = screen.getByLabelText('Email');
    const passwordInput = screen.getByLabelText('Password');
    const registerButton = screen.getByRole('button', { name: 'Daftar' });

    await userEvent.type(nameInput, 'John Doe');
    await userEvent.type(emailInput, 'john@example.com');
    await userEvent.type(passwordInput, 'password123');
    await userEvent.click(registerButton);

    // Assert
    expect(asyncRegisterUser).toHaveBeenCalledWith({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'password123',
    });
    expect(mockDispatch).toHaveBeenCalled();
  });
});
