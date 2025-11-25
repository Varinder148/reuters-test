import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Suggestions from '../Suggestions.jsx';

describe('Suggestions', () => {
  it('shows idle helper text when no query yet', () => {
    render(
      <Suggestions
        status="idle"
        results={[]}
        errorMessage=""
        query=""
      />,
    );

    expect(
      screen.getByText(/Start typing to fetch autocomplete suggestions/i),
    ).toBeInTheDocument();
  });

  it('renders clickable results when status is success', () => {
    const handleSelect = vi.fn();
    const words = ['alpha', 'beta'];

    render(
      <Suggestions
        status="success"
        results={words}
        errorMessage=""
        query="a"
        onSelect={handleSelect}
      />,
    );

    const firstButton = screen.getByRole('button', { name: 'alpha' });
    expect(firstButton).toBeInTheDocument();

    fireEvent.click(firstButton);
    expect(handleSelect).toHaveBeenCalledWith('alpha');
  });
});

