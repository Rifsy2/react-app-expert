import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import ThreadItem from './ThreadItem';

export default {
  title: 'Components/ThreadItem',
  component: ThreadItem,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
          <Story />
        </div>
      </MemoryRouter>
    ),
  ],
  argTypes: {
    onUpvote: { action: 'onUpvote' },
    onDownvote: { action: 'onDownvote' },
  },
};

const defaultUser = {
  id: 'user-1',
  name: 'Budi Raharjo',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
};

const defaultThread = {
  id: 'thread-123',
  title: 'Membangun Arsitektur React yang Scalable',
  body: 'Bagaimana cara terbaik mengorganisasi folder dan state dalam aplikasi React skala besar? Mari diskusikan pola-pola arsitektur seperti feature-based folder structure dan Redux Toolkit slice structure.',
  category: 'react',
  createdAt: '2026-07-22T08:30:00.000Z',
  upVotesBy: ['user-1', 'user-2'],
  downVotesBy: [],
  totalComments: 14,
  user: defaultUser,
};

export const Normal = {
  args: {
    ...defaultThread,
    authUser: null,
  },
};

export const UpvotedByMe = {
  args: {
    ...defaultThread,
    authUser: { id: 'user-1' },
    upVotesBy: ['user-1', 'user-2'],
    downVotesBy: [],
  },
};

export const DownvotedByMe = {
  args: {
    ...defaultThread,
    authUser: { id: 'user-1' },
    upVotesBy: ['user-2'],
    downVotesBy: ['user-1'],
  },
};
