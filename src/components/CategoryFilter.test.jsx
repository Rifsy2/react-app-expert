import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CategoryFilter from './CategoryFilter';

describe('CategoryFilter component', () => {
  it('should render popular categories filter options and the default #semua chip', () => {
    // Arrange
    const categories = ['react', 'redux', 'testing'];
    const selectedCategory = '';
    const onSelectCategory = vi.fn();

    // Act
    render(
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    );

    // Assert
    expect(screen.getByText('Kategori Populer')).toBeInTheDocument();
    expect(screen.getByText('#semua')).toBeInTheDocument();
    expect(screen.getByText('#react')).toBeInTheDocument();
    expect(screen.getByText('#redux')).toBeInTheDocument();
    expect(screen.getByText('#testing')).toBeInTheDocument();
  });

  it('should call onSelectCategory with empty string when #semua chip is clicked', async () => {
    // Arrange
    const categories = ['react', 'redux'];
    const selectedCategory = 'react';
    const onSelectCategory = vi.fn();

    render(
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    );

    // Act
    const allChip = screen.getByText('#semua');
    await userEvent.click(allChip);

    // Assert
    expect(onSelectCategory).toHaveBeenCalledWith('');
  });

  it('should call onSelectCategory with the clicked category when a category chip is clicked', async () => {
    // Arrange
    const categories = ['react', 'redux'];
    const selectedCategory = '';
    const onSelectCategory = vi.fn();

    render(
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    );

    // Act
    const reactChip = screen.getByText('#react');
    await userEvent.click(reactChip);

    // Assert
    expect(onSelectCategory).toHaveBeenCalledWith('react');
  });

  it('should apply the active class only to the selected category chip', () => {
    // Arrange
    const categories = ['react', 'redux'];
    const selectedCategory = 'react';
    const onSelectCategory = vi.fn();

    render(
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={onSelectCategory}
      />
    );

    // Assert
    const reactChip = screen.getByText('#react');
    const reduxChip = screen.getByText('#redux');
    const allChip = screen.getByText('#semua');

    expect(reactChip).toHaveClass('active');
    expect(reduxChip).not.toHaveClass('active');
    expect(allChip).not.toHaveClass('active');
  });
});
