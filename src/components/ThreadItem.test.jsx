import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import ThreadItem from './ThreadItem';

describe('ThreadItem component', () => {
  const defaultProps = {
    id: 'thread-1',
    title: 'Belajar React Testing',
    body: 'Ini adalah panduan lengkap cara melakukan testing di React dengan Vitest.',
    category: 'react',
    createdAt: '2026-07-20T10:00:00.000Z',
    upVotesBy: ['user-1', 'user-2'],
    downVotesBy: [],
    totalComments: 5,
    user: {
      id: 'author-1',
      name: 'Budi Raharjo',
      avatar: 'https://generated-image-url.jpg',
    },
    authUser: { id: 'user-1' },
    onUpvote: vi.fn(),
    onDownvote: vi.fn(),
  };

  it('should render the thread details correctly', () => {
    // Act
    render(
      <MemoryRouter>
        <ThreadItem {...defaultProps} />
      </MemoryRouter>
    );

    // Assert
    expect(screen.getByText('Belajar React Testing')).toBeInTheDocument();
    expect(screen.getByText('Ini adalah panduan lengkap cara melakukan testing di React dengan Vitest.')).toBeInTheDocument();
    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('Budi Raharjo')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument(); // Upvote count
    expect(screen.getByText('0')).toBeInTheDocument(); // Downvote count
    expect(screen.getByText('5')).toBeInTheDocument(); // Comment count
    
    // Check avatar
    const avatar = screen.getByAltText('Budi Raharjo');
    expect(avatar).toBeInTheDocument();
    expect(avatar).toHaveAttribute('src', 'https://generated-image-url.jpg');
  });

  it('should call onUpvote when upvote button is clicked', async () => {
    // Act
    render(
      <MemoryRouter>
        <ThreadItem {...defaultProps} />
      </MemoryRouter>
    );

    const upvoteBtn = screen.getByTitle('Suka');
    await userEvent.click(upvoteBtn);

    // Assert
    expect(defaultProps.onUpvote).toHaveBeenCalledWith('thread-1');
  });

  it('should call onDownvote when downvote button is clicked', async () => {
    // Act
    render(
      <MemoryRouter>
        <ThreadItem {...defaultProps} />
      </MemoryRouter>
    );

    const downvoteBtn = screen.getByTitle('Tidak Suka');
    await userEvent.click(downvoteBtn);

    // Assert
    expect(defaultProps.onDownvote).toHaveBeenCalledWith('thread-1');
  });

  it('should highlight the upvote button if the authenticated user has upvoted', () => {
    // Arrange
    const props = {
      ...defaultProps,
      upVotesBy: ['user-1'], // authUser is user-1, so they have upvoted
    };

    // Act
    render(
      <MemoryRouter>
        <ThreadItem {...props} />
      </MemoryRouter>
    );

    // Assert
    const upvoteBtn = screen.getByTitle('Suka');
    expect(upvoteBtn).toHaveClass('active');
    
    const downvoteBtn = screen.getByTitle('Tidak Suka');
    expect(downvoteBtn).not.toHaveClass('active');
  });
});
