import React from 'react';
import CategoryFilter from './CategoryFilter';

export default {
  title: 'Components/CategoryFilter',
  component: CategoryFilter,
  argTypes: {
    onSelectCategory: { action: 'onSelectCategory' },
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', background: '#080c14', minHeight: '200px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Default = {
  args: {
    categories: ['react', 'redux', 'testing', 'vite'],
    selectedCategory: '',
  },
};

export const SelectedReact = {
  args: {
    categories: ['react', 'redux', 'testing', 'vite'],
    selectedCategory: 'react',
  },
};
